import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ldmdqxkgweewzeokzqft.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkbWRxeGtnd2Vld3plb2t6cWZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MDYzMTMsImV4cCI6MjA3ODQ4MjMxM30.CXbeE0E9RIs0Kz2mneA_h3JSSHXqEaTH4uvfKACkg4c';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
