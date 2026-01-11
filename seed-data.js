
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bjohykxxeymwrvkkarmh.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqb2h5a3h4ZXltd3J2a2thcm1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODY1NDgsImV4cCI6MjA4MzY2MjU0OH0.MnB8XCYI4jC5Gn_-t771DvWN2tQ9DWmg6EgPTubRoEA'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const MOCK_RESOURCES = [
    {
        title: "Manuel d'Anesthésie Clinique",
        description: "Le guide complet pour la pratique clinique de l'anesthésie. Couvre les protocoles standards et les cas d'urgence.",
        type: "book",
        department: "Anesthésie-Réanimation",
        file_path: "mock.pdf",
        status: "validated",
        tags: ["Anesthésie", "Clinique", "Urgence"],
        views: 124,
        downloads: 45
    },
    {
        title: "Chirurgie de la Cataracte : Techniques",
        description: "Vidéo détaillée des techniques modernes de phacoémulsification.",
        type: "video",
        video_url: "https://youtube.com/watch?v=mock",
        department: "Ophtalmologie",
        status: "validated",
        tags: ["Chirurgie", "Cataracte", "Technique"],
        views: 89,
        downloads: 0
    },
    {
        title: "Psychopathologie de l'Adulte",
        description: "Cours magistral sur les troubles de la personnalité chez l'adulte.",
        type: "course",
        department: "Santé Mentale",
        status: "validated",
        tags: ["Psychopathologie", "Adulte", "Cours"],
        views: 210,
        downloads: 112
    },
    {
        title: "Guide de Maintenance des Équipements",
        description: "Protocoles de maintenance préventive pour le matériel biomédical.",
        type: "book",
        department: "Instrumentation du Bloc Opératoire",
        status: "validated",
        tags: ["Maintenance", "Biomédical"],
        views: 56,
        downloads: 12
    },
    {
        title: "Protocoles de Réanimation",
        description: "Fiches techniques pour la prise en charge des urgences vitales.",
        type: "book",
        department: "Anesthésie-Réanimation",
        status: "validated",
        tags: ["Réanimation", "Urgence"],
        views: 300,
        downloads: 150
    }
]

async function seed() {
    console.log("Logging in...")

    const { data: { session }, error: authError } = await supabase.auth.signInWithPassword({
        email: 'code@gmail.com',
        password: 'password123'
    })

    if (authError) {
        console.error("Login failed:", authError)
        return
    }

    console.log("Logged in as:", session.user.id)

    const resourcesToInsert = MOCK_RESOURCES.map(r => ({
        ...r,
        author_id: session.user.id,
        created_at: new Date().toISOString()
    }))

    const { data, error } = await supabase.from('resources').insert(resourcesToInsert).select()

    if (error) {
        console.error("Seed failed:", error)
    } else {
        console.log("Seed successful!", data.length, "items added.")
    }
}

seed()
