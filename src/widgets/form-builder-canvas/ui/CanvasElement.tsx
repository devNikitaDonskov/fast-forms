'use client';

import React from 'react';
import { Trash2, Copy } from 'lucide-react';
import { FormElement } from '../../../entities/form-element';
import { useFormStore } from '../../../entities/form-schema';
import { AppMode } from '../../../shared/types';
import { cn } from '../../../shared/lib/cn';
import { RatingInput } from './RatingInput';

interface CanvasElementProps {
  element: FormElement;
  isSelected: boolean;
  mode: AppMode;
  onClick: () => void;
}

/**
 * Рендерит превью элемента формы на холсте.
 * В admin-режиме — показывает контролы (удалить, дублировать).
 * В preview-режиме — рендерит реальный интерактивный input.
 */
export function CanvasElement({ element, isSelected, mode, onClick }: CanvasElementProps) {
  const { removeElement, duplicateElement } = useFormStore();

  return (
    <div
      role={mode === 'admin' ? 'button' : undefined}
      tabIndex={mode === 'admin' ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      className={cn(
        'relative rounded-lg bg-white p-4 shadow-sm',
        mode === 'admin' && 'cursor-pointer',
      )}
    >
      {/* Тулбар управления (только в admin-режиме при выделении) */}
      {mode === 'admin' && isSelected && (
        <div className="absolute -top-3 right-2 flex items-center gap-1 rounded-md border border-gray-200 bg-white shadow-sm px-1.5 py-0.5">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); duplicateElement(element.id); }}
            aria-label="Дублировать"
            className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); removeElement(element.id); }}
            aria-label="Удалить"
            className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Контент элемента */}
      <ElementContent element={element} interactive={mode === 'preview'} />
    </div>
  );
}

// ─── Рендер конкретного типа элемента ────────────────────────────────────────

interface ElementContentProps {
  element: FormElement;
  interactive: boolean;
}

function ElementContent({ element, interactive }: ElementContentProps) {
  const inputCls = cn(
    'mt-1.5 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm',
    'focus:outline-none focus:ring-2 focus:ring-indigo-500',
    !interactive && 'pointer-events-none bg-gray-50',
  );

  switch (element.type) {
    case 'divider':
      return <hr className="border-gray-200" />;

    case 'heading':
      return (
        <p
          className={cn(
            'font-bold text-gray-900',
            element.level === 1 && 'text-2xl',
            element.level === 2 && 'text-xl',
            element.level === 3 && 'text-lg',
          )}
        >
          {element.label}
        </p>
      );

    case 'paragraph':
      return <p className="text-sm text-gray-600 leading-relaxed">{element.content}</p>;

    default:
      return (
        <fieldset className="space-y-0">
          <legend className="block text-sm font-medium text-gray-800">
            {element.label}
            {element.validation?.required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </legend>
          {element.description && (
            <p className="mt-0.5 text-xs text-gray-400">{element.description}</p>
          )}
          <FieldInput
            element={element}
            className={inputCls}
            interactive={interactive}
            fieldName={interactive ? element.id : undefined}
          />
        </fieldset>
      );
  }
}

function FieldInput({
  element,
  className,
  interactive,
  fieldName,
}: {
  element: FormElement;
  className: string;
  interactive: boolean;
  fieldName?: string;
}) {
  switch (element.type) {
    case 'text':
    case 'email':
    case 'phone':
      return (
        <input
          type={element.type === 'email' ? 'email' : 'text'}
          name={fieldName}
          className={className}
          placeholder={element.placeholder}
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    case 'number':
      return (
        <input
          type="number"
          name={fieldName}
          className={className}
          placeholder={element.placeholder}
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    case 'textarea':
      return (
        <textarea
          name={fieldName}
          rows={element.rows}
          className={cn(className, 'resize-y')}
          placeholder={element.placeholder}
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    case 'select':
      return (
        <select
          name={fieldName}
          className={className}
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        >
          <option value="">Выберите вариант...</option>
          {element.options.map((opt) => (
            <option key={opt.id} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );

    case 'radio':
      return (
        <div className="mt-2 space-y-2">
          {element.options.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={fieldName ?? element.id}
                value={opt.value}
                disabled={!interactive}
                required={interactive && !!element.validation?.required}
              />
              <span className="text-sm text-gray-700">{opt.label}</span>
            </label>
          ))}
        </div>
      );

    case 'checkbox':
      return (
        <div className="mt-2 space-y-2">
          {element.options.map((opt) => (
            <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name={fieldName}
                value={opt.value}
                disabled={!interactive}
              />
              <span className="text-sm text-gray-700">{opt.label}</span>
            </label>
          ))}
        </div>
      );

    case 'date':
      return (
        <input
          type="date"
          name={fieldName}
          className={className}
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    case 'file':
      return (
        <input
          type="file"
          name={fieldName}
          multiple={element.multiple}
          accept={element.accept}
          className="mt-1.5 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-medium hover:file:bg-indigo-100"
          disabled={!interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    case 'rating':
      return (
        <RatingInput
          maxRating={element.maxRating}
          fieldName={fieldName}
          interactive={interactive}
          required={interactive && !!element.validation?.required}
        />
      );

    default:
      return null;
  }
}
