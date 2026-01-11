
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bjohykxxeymwrvkkarmh.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqb2h5a3h4ZXltd3J2a2thcm1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODY1NDgsImV4cCI6MjA4MzY2MjU0OH0.MnB8XCYI4jC5Gn_-t771DvWN2tQ9DWmg6EgPTubRoEA'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testSignup() {
    console.log("Attempting signup for: test.debug@eam.tg")

    // Using gmail to pass validation
    const email = `demo.eam.test@gmail.com`

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: 'password123',
        options: {
            data: {
                full_name: 'Demo User',
                department: 'Médecine',
                role: 'student'
            }
        }
    })

    if (error) {
        console.error("Signup Failed!")
        console.error("Status:", error.status)
        console.error("Message:", error.message)
    } else {
        console.log("Signup Successful!")
        console.log("User ID:", data.user?.id)
        console.log("Email:", data.user?.email)
    }
}

testSignup()
