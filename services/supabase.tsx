import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xumlocwusionpvpzpmgt.supabase.co'; // Viteの場合
const supabaseAnonKey = 'sb_publishable_wAsEy8AIodu_UAtlxT9DTg_KdxnxUqY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);