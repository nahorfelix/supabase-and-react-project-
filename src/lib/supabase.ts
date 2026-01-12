import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tzmuapkfvgvkzbgdcfef.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR6bXVhcGtmdmd2a3piZ2RjZmVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0NDY2MTEsImV4cCI6MjA4MTAyMjYxMX0.Jf3YECsJYGrAPVdBwSMUHG6tKlM8qUtsxQ8PiFdnzRE';

// This is the single instance that should be used everywhere
export const supabase = createClient(supabaseUrl, supabaseKey);