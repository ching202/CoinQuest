-- Local fixture access only; the shared correction SQL stays unchanged.
revoke execute on function public.complete_quest(uuid, uuid) from public;
grant execute on function public.complete_quest(uuid, uuid) to anon;
