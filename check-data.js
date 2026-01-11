
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bjohykxxeymwrvkkarmh.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqb2h5a3h4ZXltd3J2a2thcm1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODY1NDgsImV4cCI6MjA4MzY2MjU0OH0.MnB8XCYI4jC5Gn_-t771DvWN2tQ9DWmg6EgPTubRoEA'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function checkData() {
    console.log("Checking resources table...")

    // Check all data
    const { data, error } = await supabase
        .from('resources')
        .select('*, profiles(full_name)')

    if (error) {
        console.error("Error:", error)
    } else {
        console.log(`Found ${data.length} resources.`)
        if (data.length > 0) console.log(data[0])
    }
}

checkData()
