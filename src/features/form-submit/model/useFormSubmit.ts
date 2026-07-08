'use client'

import { useState } from 'react'
import { FormElement } from '../../../entities/form-element'
import { submitForm } from '../api/submitForm'
import { collectFormValues } from '../lib/collectFormValues'

interface UseFormSubmitOptions {
  formId: string
  formTitle: string
  elements: FormElement[]
  successMessage: string
}

export function useFormSubmit({
  formId,
  formTitle,
  elements,
  successMessage,
}: UseFormSubmitOptions) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('loading')
    setMessage(null)

    try {
      const values = collectFormValues(form, elements)

      await submitForm({
        formId,
        formTitle,
        submittedAt: new Date().toISOString(),
        values,
      })

      setStatus('success')
      setMessage(successMessage)
      form.reset()
    } catch {
      setStatus('error')
      setMessage('Ошибка при отправке. Попробуйте ещё раз.')
    }
  }

  return { handleSubmit, status, message }
}
