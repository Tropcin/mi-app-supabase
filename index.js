import { createClient } from '@supabase/supabase-js' 
import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const supabaseUrl = 'https://ipalhhphllhxsjjcyfsj.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlwYWxoaHBobGxoeHNqamN5ZnNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MzM0NzUsImV4cCI6MjA5MzUwOTQ3NX0.QOAsqnd4PDl_Qw4r93wkoUt9y346Q6gW3IuGp_tExVQ' 
const supabase = createClient(supabaseUrl, supabaseKey) 

const app = express()
app.use(express.json())
app.use(express.static(__dirname))

// Servir el HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

// Endpoint para guardar estudiante
app.post('/api/estudiantes', async (req, res) => {
  const { nombre, carrera } = req.body
  
  if (!nombre || !carrera) {
    return res.status(400).json({ error: 'Nombre y carrera son requeridos' })
  }
  
  const { data, error } = await supabase
    .from('estudiantes')
    .insert([{ nombre, carrera }])
  
  if (error) {
    console.log('Error:', error)
    res.status(500).json({ error: error.message })
  } else {
    res.json({ success: true, data })
  }
})

// Obtener todos los estudiantes
app.get('/api/estudiantes', async (req, res) => {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')
  
  if (error) {
    res.status(500).json({ error: error.message })
  } else {
    res.json(data)
  }
})

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})
