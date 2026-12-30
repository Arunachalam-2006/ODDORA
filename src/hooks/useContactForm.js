'use client'

import { useCallback, useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INITIAL_VALUES = { name: '', email: '', message: '' }

function validateValues(values) {
  const nextErrors = {}

  if (!values.name.trim()) {
    nextErrors.name = 'Please enter your name.'
  }

  if (!values.email.trim()) {
    nextErrors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  if (values.message.trim().length < 10) {
    nextErrors.message = 'Please share a few words about your project (10+ characters).'
  }

  return nextErrors
}

export default function useContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [prepared, setPrepared] = useState(false)
  const [mailLink, setMailLink] = useState('')
  const [copied, setCopied] = useState(false)

  const handleChange = useCallback((event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const updated = { ...prev }
      delete updated[name]
      return updated
    })
  }, [])

  const submitInquiry = useCallback(
    (event) => {
      event.preventDefault()
      const validationErrors = validateValues(values)

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors)
        const firstInvalid = Object.keys(validationErrors)[0]
        const input = event.currentTarget.elements.namedItem(firstInvalid)
        if (input && typeof input.focus === 'function') {
          input.focus()
        }
        return
      }

      const name = values.name.trim()
      const email = values.email.trim()
      const message = values.message.trim()
      const subject = encodeURIComponent(`Project inquiry from ${name}`)
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}`,
      )

      setErrors({})
      setMailLink(`mailto:hello@oddora.studio?subject=${subject}&body=${body}`)
      setPrepared(true)
    },
    [values],
  )

  const editInquiry = useCallback(() => {
    setPrepared(false)
  }, [])

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setPrepared(false)
    setMailLink('')
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('hello@oddora.studio')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [])

  return {
    values,
    errors,
    prepared,
    mailLink,
    copied,
    handleChange,
    submitInquiry,
    editInquiry,
    resetForm,
    copyEmail,
  }
}
