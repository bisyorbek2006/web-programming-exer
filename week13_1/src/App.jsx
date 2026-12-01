import { useState } from 'react'
import './App.css'

const blank = { name: '', email: '', track: '', level: '', message: '', consent: false }

export default function App() {
  const [values, setValues] = useState(blank)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, type, checked, value } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventEvent
