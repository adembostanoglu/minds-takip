-- Applied to production on 2026-12-01.
-- Add covering indexes for foreign keys that do not already have one.

do $$
declare
  r record;
  cols text;
  idx_name text;
begin
  for r in
    select c.oid,c.conname,c.conrelid,n.nspname schema_name,cl.relname table_name,c.conkey
    from pg_constraint c
    join pg_class cl on cl.oid=c.conrelid
    join pg_namespace n on n.oid=cl.relnamespace
    where c.contype='f'
      and n.nspname in ('public','private')
      and not exists(
        select 1
        from pg_index i
        where i.indrelid=c.conrelid
          and i.indisvalid
          and i.indisready
          and (i.indkey::smallint[])[0:cardinality(c.conkey)-1]=c.conkey
      )
  loop
    select string_agg(format('%I',a.attname),', ' order by u.ord)
      into cols
    from unnest(r.conkey) with ordinality u(attnum,ord)
    join pg_attribute a on a.attrelid=r.conrelid and a.attnum=u.attnum;

    idx_name:=left(r.table_name||'_'||r.conname||'_idx',63);
    execute format('create index if not exists %I on %I.%I (%s)',
                   idx_name,r.schema_name,r.table_name,cols);
  end loop;
end $$;
