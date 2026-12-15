//Imports
const { createClient } = require('@supabase/supabase-js');
require('dotenv');


const supabase_url = process.env.SUPABASE_URL;
const supabase_key = process.env.SUPABASE_ANON_KEY;

//Error Handling
if (!supabase_url || !supabase_key) {
    throw new Error('Supabase credentials are missing');
}

//Client Creation and Connection
const supabase = createClient (supabase_url, supabase_key);

module.exports = supabase;