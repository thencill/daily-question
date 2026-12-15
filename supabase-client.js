// Publishable keys are intended for browser use. Never put a secret/service_role key here.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";
const SUPABASE_URL = "https://sowtkjlsgyqujvtgfqoj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_XptK_XVAQFWxcGDncwgoLg_iWlSxSc8";
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
