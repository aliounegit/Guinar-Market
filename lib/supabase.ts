import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Export client without generic for now to avoid type conflicts
// TODO: Generate types with: npx supabase gen types typescript --project-id [PROJECT_ID]
export const supabase = createClient(supabaseUrl, supabaseKey)
