export interface SubmitFormPayload {
  formId: string
  formTitle: string
  submittedAt: string
  values: Record<string, unknown>
}

export async function submitForm(payload: SubmitFormPayload): Promise<void> {
  const response = await fetch('/api/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('Не удалось отправить форму')
  }
}
