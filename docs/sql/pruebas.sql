-- Se ejecuta después de reglas.sql, en una base vacía. Se detiene en el primer fallo.
\set ON_ERROR_STOP on
create function debe_fallar(p_sql text, p_texto text) returns void language plpgsql as $$
begin
  begin execute p_sql;
  exception when others then
    if sqlerrm ilike '%' || p_texto || '%' then raise notice 'ok   %', p_texto; return; end if;
    raise exception 'Falló por otro motivo: %', sqlerrm;
  end;
  raise exception 'Debía fallar: %', p_texto;
end $$;
grant execute on function debe_fallar(text, text) to almibar_app;

insert into negocios values ('00000000-0000-0000-0000-00000000000a', 'Almíbar'), ('00000000-0000-0000-0000-00000000000b', 'Otra');
insert into productos (id, negocio_id, nombre, piezas, precio) values
 ('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-00000000000a', 'Mediana', 48, 3),
 ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-00000000000b', 'Ajena', 10, 1);
insert into franjas (id, negocio_id, fecha, hora) values
 ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-00000000000a', hoy() + 1, '10:00'),
 ('00000000-0000-0000-0000-0000000000f2', '00000000-0000-0000-0000-00000000000a', hoy() + 1, '10:30'),
 ('00000000-0000-0000-0000-0000000000f3', '00000000-0000-0000-0000-00000000000a', hoy() - 1, '10:00');

set role almibar_app;
select set_config('app.negocio_id', '00000000-0000-0000-0000-00000000000a', false);
select numero as "debe ser 1" from crear_pedido('00000000-0000-0000-0000-0000000000f1', 'Ana', '0991234567', 'web', 'k1', '[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":14}]');
select numero as "repetido, sigue 1" from crear_pedido('00000000-0000-0000-0000-0000000000f1', 'Ana', '0991234567', 'web', 'k1', '[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":14}]');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f1','B','0991234567','web','k2','[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":7}]')$q$, 'Solo quedan 6');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f3','B','0991234567','web','k3','[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":1}]')$q$, 'ya pasó');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f1','B','0991234567','web','k4','[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":30}]')$q$, 'ya tiene pedidos');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f2','B','0991234567','web','k5','[{"producto_id":"00000000-0000-0000-0000-0000000000b1","cantidad":1}]')$q$, 'no existe');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f2','B','123','web','k6','[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":1}]')$q$, 'celular');
select numero as "grande, 2" from crear_pedido('00000000-0000-0000-0000-0000000000f2', 'Escuela', '0991234567', 'web', 'k7', '[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":30}]');
select debe_fallar($q$select crear_pedido('00000000-0000-0000-0000-0000000000f2','B','0991234567','web','k8','[{"producto_id":"00000000-0000-0000-0000-0000000000a1","cantidad":1}]')$q$, 'Solo quedan 0');
select debe_fallar($q$select avanzar_pedido((select id from pedidos where numero=1),'listo')$q$, 'cambió');
select estado from avanzar_pedido((select id from pedidos where numero = 1), 'recibido');
select debe_fallar($q$select avanzar_pedido((select id from pedidos where numero=1),'recibido')$q$, 'cambió');
select estado from avanzar_pedido((select id from pedidos where numero = 1), 'armando');
select count(*) as "un solo aviso de listo" from avisos where tipo = 'listo';
select debe_fallar('delete from pedidos', 'denied');
select set_config('app.negocio_id', '00000000-0000-0000-0000-00000000000b', false);
select count(*) as "otro negocio ve 0" from pedidos;
select debe_fallar($q$insert into franjas (negocio_id, fecha, hora) values ('00000000-0000-0000-0000-00000000000a', current_date, '11:00')$q$, 'row-level security');
select set_config('app.negocio_id', '', false);
select count(*) as "sin sesion ve 0" from pedidos;
reset role;
