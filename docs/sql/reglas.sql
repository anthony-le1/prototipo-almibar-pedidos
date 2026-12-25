-- Almíbar · reglas críticas de la base. Propuesta probada en PostgreSQL 16.
-- El servidor abre cada transacción con: select set_config('app.negocio_id', '<uuid>', true);
create role almibar_app nologin;

create function mi_negocio() returns uuid language sql stable as
$$ select nullif(current_setting('app.negocio_id', true), '')::uuid $$;
create function hoy() returns date language sql stable as
$$ select (now() at time zone 'America/Guayaquil')::date $$;

create table negocios (
  id uuid primary key default gen_random_uuid(),
  nombre text not null
);
create table productos (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null references negocios(id),
  nombre text not null,
  piezas int not null check (piezas > 0),
  precio numeric(10,2) not null check (precio > 0),
  activo boolean not null default true,
  unique (id, negocio_id)
);
create table franjas (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null references negocios(id),
  fecha date not null,
  hora time not null,
  cupo int not null default 20 check (cupo > 0),
  unique (negocio_id, fecha, hora),
  unique (id, negocio_id)
);
create table contadores (
  negocio_id uuid not null references negocios(id),
  fecha date not null,
  ultimo int not null,
  primary key (negocio_id, fecha)
);
create table pedidos (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null references negocios(id),
  franja_id uuid not null,
  fecha date not null,
  numero int not null,
  fundas int not null check (fundas between 1 and 200),
  nombre text not null check (length(trim(nombre)) between 1 and 60),
  celular text check (celular ~ '^09[0-9]{8}$'),
  canal text not null check (canal in ('web', 'whatsapp', 'mostrador')),
  estado text not null default 'recibido'
    check (estado in ('recibido', 'armando', 'listo', 'entregado')),
  clave text not null,                    -- evita duplicar si se envía dos veces
  anulado boolean not null default false,
  motivo_anulacion text,
  creado_en timestamptz not null default now(),
  check (not anulado or motivo_anulacion is not null),
  unique (negocio_id, fecha, numero),
  unique (negocio_id, clave),
  unique (id, negocio_id),
  foreign key (franja_id, negocio_id) references franjas (id, negocio_id)
);
create table pedido_items (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  pedido_id uuid not null,
  producto_id uuid not null,
  cantidad int not null check (cantidad > 0),
  precio numeric(10,2) not null,          -- copia del precio del momento
  foreign key (pedido_id, negocio_id) references pedidos (id, negocio_id),
  foreign key (producto_id, negocio_id) references productos (id, negocio_id)
);
create table avisos (
  id uuid primary key default gen_random_uuid(),
  negocio_id uuid not null,
  pedido_id uuid not null,
  tipo text not null check (tipo in ('confirmado', 'listo')),
  estado text not null default 'pendiente' check (estado in ('pendiente', 'enviado', 'fallido')),
  intentos int not null default 0,
  creado_en timestamptz not null default now(),
  unique (pedido_id, tipo),
  foreign key (pedido_id, negocio_id) references pedidos (id, negocio_id)
);

-- Un pedido entra completo o no entra. La fila de la franja se bloquea: dos
-- personas no pueden tomar a la vez el último cupo.
create function crear_pedido(p_franja uuid, p_nombre text, p_celular text,
  p_canal text, p_clave text, p_items jsonb) returns pedidos
language plpgsql as $$
declare f franjas; p pedidos; v_fundas int; v_usado int; v_num int; v_validos int;
begin
  select * into p from pedidos where negocio_id = mi_negocio() and clave = p_clave;
  if found then return p; end if;

  select * into f from franjas where id = p_franja and negocio_id = mi_negocio() for update;
  if not found then raise exception 'La hora elegida no existe'; end if;
  if (f.fecha + f.hora) <= (now() at time zone 'America/Guayaquil') then
    raise exception 'Esa hora ya pasó';
  end if;

  -- se repite después del bloqueo por si el mismo envío llegó dos veces
  select * into p from pedidos where negocio_id = mi_negocio() and clave = p_clave;
  if found then return p; end if;

  select sum((i->>'cantidad')::int), count(pr.id) into v_fundas, v_validos
  from jsonb_array_elements(p_items) i
  left join productos pr on pr.id = (i->>'producto_id')::uuid
    and pr.negocio_id = mi_negocio() and pr.activo;
  if v_fundas is null or v_validos <> jsonb_array_length(p_items) then
    raise exception 'Hay un producto que no existe o no está a la venta';
  end if;

  select coalesce(sum(fundas), 0) into v_usado
  from pedidos where franja_id = f.id and not anulado;
  if v_fundas > f.cupo then            -- pedido grande: día siguiente y franja completa
    if f.fecha <= hoy() then raise exception 'Los pedidos grandes se preparan de un día para otro'; end if;
    if v_usado > 0 then raise exception 'Esa hora ya tiene pedidos'; end if;
  elsif v_usado + v_fundas > f.cupo then
    raise exception 'Solo quedan % fundas en esa hora', greatest(f.cupo - v_usado, 0);
  end if;

  insert into contadores values (mi_negocio(), f.fecha, 1)
  on conflict (negocio_id, fecha) do update set ultimo = contadores.ultimo + 1
  returning ultimo into v_num;

  insert into pedidos (negocio_id, franja_id, fecha, numero, fundas, nombre, celular, canal, clave)
  values (mi_negocio(), f.id, f.fecha, v_num, v_fundas, trim(p_nombre), p_celular, p_canal, p_clave)
  returning * into p;
  insert into pedido_items (negocio_id, pedido_id, producto_id, cantidad, precio)
  select mi_negocio(), p.id, pr.id, (i->>'cantidad')::int, pr.precio
  from jsonb_array_elements(p_items) i join productos pr on pr.id = (i->>'producto_id')::uuid;
  insert into avisos (negocio_id, pedido_id, tipo) values (mi_negocio(), p.id, 'confirmado');
  return p;
end $$;

-- Avanza un solo paso. p_desde es el estado que veía la pantalla: si otra
-- persona ya lo movió, no lo salta dos veces.
create function avanzar_pedido(p_pedido uuid, p_desde text) returns pedidos
language plpgsql as $$
declare p pedidos; v_sig text;
begin
  v_sig := case p_desde when 'recibido' then 'armando' when 'armando' then 'listo'
                        when 'listo' then 'entregado' end;
  if v_sig is null then raise exception 'Ese pedido ya terminó'; end if;
  update pedidos set estado = v_sig
  where id = p_pedido and negocio_id = mi_negocio() and estado = p_desde and not anulado
  returning * into p;
  if not found then raise exception 'El pedido cambió; actualiza la pantalla'; end if;
  if v_sig = 'listo' then
    insert into avisos (negocio_id, pedido_id, tipo) values (p.negocio_id, p.id, 'listo')
    on conflict do nothing;
  end if;
  return p;
end $$;

-- Lo que muestra la pantalla del local: números, nunca nombres.
create view pantalla with (security_invoker = true) as
  select numero, estado from pedidos
  where fecha = hoy() and estado in ('armando', 'listo') and not anulado;

do $$ declare t text; begin
  foreach t in array array['productos','franjas','contadores','pedidos','pedido_items','avisos'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy solo_mi_negocio on %I using (negocio_id = mi_negocio()) with check (negocio_id = mi_negocio())', t);
  end loop;
end $$;
alter table negocios enable row level security;
create policy solo_mi_negocio on negocios for select using (id = mi_negocio());

grant usage on schema public to almibar_app;
grant select on all tables in schema public to almibar_app;
grant insert, update on productos, franjas, contadores, pedidos, pedido_items, avisos to almibar_app;
-- Sin permiso de borrado: nada se elimina.
