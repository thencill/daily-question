// Daily Question's browser-side Supabase client.
// The publishable key is designed for public browser use; never put a secret/service_role key here.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";

const SUPABASE_URL = "https://sowtkjlsgyqujvtgfqoj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_XptK_XVAQFWxcGDncwgoLg_iWlSxSc8";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

window.dailyQuestionSupabase = supabase;
window.dispatchEvent(new Event("daily-question:supabase-ready"));

// This only checks whether a session exists. It does not create an account,
// save answers, or send answer text anywhere.
supabase.auth.getSession().then(({ error }) => {
  if (error) {
    console.error("Daily Question could not initialize its Supabase session.", error.message);
    return;
  }
  console.info("Daily Question connected to Supabase.");
}).catch((error) => {
  console.error("Daily Question could not connect to Supabase.", error);
});
