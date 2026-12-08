-- Execute no SQL Editor do Supabase depois da criação da função claim_download.
grant execute on function public.claim_download(uuid) to service_role;
