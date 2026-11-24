-- Habilitar Row Level Security (RLS) en las tablas públicas expuestas
-- Resuelve la advertencia de seguridad crítica rls_disabled_in_public
-- Dado que la aplicación Next.js accede mediante SUPABASE_SERVICE_ROLE_KEY (service_role),
-- el servidor mantiene acceso completo sin verse afectado por las políticas RLS.

ALTER TABLE public.app_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;
