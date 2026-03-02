import { createClient } from '@supabase/supabase-js';
import { validateEnv } from './env';

export function createSupabaseAdminClient() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = validateEnv();
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
}
