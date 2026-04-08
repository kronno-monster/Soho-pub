const express = require('express')
const router = express.Router()
const supabase = require('../db')

// GET todas las fotos
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('galeria').select('*').order('orden')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// POST agregar foto
router.post('/', async (req, res) => {
  const { imagen_url, descripcion, orden } = req.body
  if (!imagen_url)
    return res.status(400).json({ error: 'imagen_url es obligatorio' })
  const { data, error } = await supabase
    .from('galeria').insert([{ imagen_url, descripcion, orden }]).select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
})

// DELETE eliminar foto
router.delete('/:id', async (req, res) => {
  const { error } = await supabase.from('galeria').delete().eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ mensaje: 'Foto eliminada' })
})

module.exports = router