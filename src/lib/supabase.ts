import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * Indica si las credenciales de Supabase están presentes.
 * Si es `false`, la app muestra una pantalla de configuración en vez de fallar.
 */
export const isSupabaseConfigured = Boolean(url && anonKey)

// Se crea con valores placeholder si falta config, para no romper el import.
// El acceso real se bloquea tras `isSupabaseConfigured` en la UI.
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
)

/** Nombre del bucket de Storage donde se guardan los archivos de cada requerimiento. */
export const FILES_BUCKET = 'requirement-files'
