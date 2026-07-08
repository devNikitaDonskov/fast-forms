import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.json()

  console.log('\n========== Form submission ==========')
  console.log('Form:', body.formTitle)
  console.log('Form ID:', body.formId)
  console.log('Submitted at:', body.submittedAt)
  console.log('Values:')
  console.log(JSON.stringify(body.values, null, 2))
  console.log('=====================================\n')

  return NextResponse.json({ ok: true })
}
