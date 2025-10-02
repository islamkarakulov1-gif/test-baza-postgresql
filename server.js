const express = require("express")
const { Pool } = require("pg")
const app = express()
app.use(express.json())
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "booking_system",
  password: "password",
  port: 5432
})
app.post("/api/bookings/reserve", async (req, res) => {
  const { event_id, user_id } = req.body
if (!event_id || !user_id) {
return res.status(400).json({ error: "event_id и user_id обязательны" })
  }
try {
const existing = await pool.query(
      "SELECT id FROM bookings WHERE event_id=$1 AND user_id=$2",
      [event_id, user_id]
    )
if (existing.rows.length > 0) {
      return res.status(400).json({ error: "уже забронировано" })
    }
const event = await pool.query("SELECT total_seats FROM events WHERE id=$1", [event_id])
    if (event.rows.length === 0) {
      return res.status(404).json({ error: "событие не найдено" })
    }
const booked = await pool.query("SELECT COUNT(*) FROM bookings WHERE event_id=$1", [event_id])
    if (parseInt(booked.rows[0].count) >= event.rows[0].total_seats) {
      return res.status(400).json({ error: "мест нет" })
    }
const booking = await pool.query(
    "INSERT INTO bookings (event_id, user_id) VALUES ($1, $2) RETURNING *",
     [event_id, user_id]
    )
res.json(booking.rows[0])
  } catch (e) {
console.error(e)
res.status(500).json({ error: "ошибка сервера" })
  }
})
app.listen(3000, () => {
  console.log("сервер запущен на 3000")
})
