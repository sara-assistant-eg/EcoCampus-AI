import { createClient } from "@supabase/supabase-js";

// Public values (safe in the browser): project URL and publishable key.
export const SUPABASE_URL = "https://zxogmbagbeqbjuyqffbg.supabase.co";
export const SUPABASE_KEY = "sb_publishable_qr6KZsYhe-WyxQpyONtIJg_ZQ2CFSSB";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
