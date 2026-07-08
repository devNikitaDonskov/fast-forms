'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '../../../shared/lib/cn'

interface RatingInputProps {
  maxRating: number
  fieldName?: string
  interactive: boolean
  required?: boolean
}

export function RatingInput({
  maxRating,
  fieldName,
  interactive,
  required,
}: RatingInputProps) {
  const [value, setValue] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const form = containerRef.current?.closest('form')
    if (!form) return

    const handleReset = () => {
      setValue(null)
      setHovered(null)
    }

    form.addEventListener('reset', handleReset)
    return () => form.removeEventListener('reset', handleReset)
  }, [])

  const displayValue = hovered ?? value ?? 0

  return (
    <div ref={containerRef} className="mt-2 flex gap-1" role="radiogroup">
      {fieldName && (
        <input type="hidden" name={fieldName} value={value ?? ''} required={required && value === null} />
      )}

      {Array.from({ length: maxRating }, (_, i) => {
        const star = i + 1
        const isActive = star <= displayValue

        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            aria-label={`Оценка ${star} из ${maxRating}`}
            aria-pressed={value === star}
            onClick={() => interactive && setValue(star)}
            onMouseEnter={() => interactive && setHovered(star)}
            onMouseLeave={() => interactive && setHovered(null)}
            className={cn(
              'text-2xl transition-colors',
              isActive ? 'text-yellow-400' : 'text-gray-300',
              interactive && 'hover:text-yellow-400',
              !interactive && 'cursor-default',
            )}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}
