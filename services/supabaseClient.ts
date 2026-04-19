import {createClient} from '@supabase/supabase-js';

// ex.1
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ------------------------------------------------------------------------------------------------

// ex.2
// export const supabase = createClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL || '',
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
// );