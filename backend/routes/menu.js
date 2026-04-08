const express = require('express')
const router = express.Router()
const supabase = require('../db')

// GET todas las categorias con sus items
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('menu_categorias')
    .select('*, menu_items(*)')
    .order('orden')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// GET items por categoria
router.get('/categoria/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('categoria_id', req.params.id)
    .eq('disponible', true)
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// POST crear item
router.post('/items', async (req, res) => {
  const { categoria_id, nombre, descripcion, precio, imagen_url } = req.body
  if (!categoria_id || !nombre || !precio)
    return res.status(400).json({ error: 'categoria_id, nombre y precio son obligatorios' })
  const { data, error } = await supabase
    .from('menu_items').insert([{ categoria_id, nombre, descripcion, precio, imagen_url }]).select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
})

// PUT actualizar item
router.put('/items/:id', async (req, res) => {
  const { nombre, descripcion, precio, imagen_url, disponible } = req.body
  const { data, error } = await supabase
    .from('menu_items').update({ nombre, descripcion, precio, imagen_url, disponible })
    .eq('id', req.params.id).select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
})

// DELETE eliminar item
router.delete('/items/:id', async (req, res) => {
  const { error } = await supabase.from('menu_items').delete().eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ mensaje: 'Item eliminado correctamente' })
})

module.exports = router