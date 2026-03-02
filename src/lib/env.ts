export function validateEnv() {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NODE_ENV } = process.env;

  if (NODE_ENV !== 'test') {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Missing required environment variables: SUPABASE_URL and/or SUPABASE_SERVICE_ROLE_KEY');
    }
  }

  return {
    SUPABASE_URL: SUPABASE_URL || '',
    SUPABASE_SERVICE_ROLE_KEY: SUPABASE_SERVICE_ROLE_KEY || '',
  };
}
