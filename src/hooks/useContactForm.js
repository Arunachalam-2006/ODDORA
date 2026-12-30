'use client'

import { useCallback, useState } from 'react'

export default function useContactForm() {
  const [sent, setSent] = useState(false)

  const submitInquiry = useCallback((event) => {
    event.preventDefault()
    setSent(true)
  }, [])

  const resetForm = useCallback(() => {
    setSent(false)
  }, [])

  return { sent, submitInquiry, resetForm }
}
