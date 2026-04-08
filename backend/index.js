const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/menu', require('./routes/menu'))
app.use('/api/reservas', require('./routes/reservas'))
app.use('/api/galeria', require('./routes/galeria'))

app.get('/', (req, res) => {
  res.json({ mensaje: '🍹 SOHO PUB API funcionando' })
})

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`🚀 Servidor SOHO PUB corriendo en http://localhost:${PORT}`)
})