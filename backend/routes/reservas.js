const express = require('express')
const router = express.Router()
const supabase = require('../db')

// GET todas las reservas (admin)
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('reservas').select('*').order('fecha').order('hora')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// GET reservas pendientes
router.get('/pendientes', async (req, res) => {
  const { data, error } = await supabase
    .from('reservas').select('*').eq('estado', 'pendiente').order('fecha')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// POST crear reserva (cliente)
router.post('/', async (req, res) => {
  const { nombre, email, telefono, fecha, hora, personas, ocasion, mensaje } = req.body
  if (!nombre || !email || !telefono || !fecha || !hora || !personas)
    return res.status(400).json({ error: 'Todos los campos obligatorios deben estar completos' })
  const { data, error } = await supabase
    .from('reservas').insert([{ nombre, email, telefono, fecha, hora, personas, ocasion, mensaje }]).select()
  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data[0])
})

// PUT cambiar estado de reserva (admin)
router.put('/:id/estado', async (req, res) => {
  const { estado } = req.body
  if (!['pendiente', 'confirmada', 'cancelada'].includes(estado))
    return res.status(400).json({ error: 'Estado inválido' })
  const { data, error } = await supabase
    .from('reservas').update({ estado }).eq('id', req.params.id).select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data[0])
})

// DELETE eliminar reserva
router.delete('/:id', async (req, res) => {
  const { error } = await supabase.from('reservas').delete().eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  res.json({ mensaje: 'Reserva eliminada' })
})

module.exports = router