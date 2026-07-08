'use client';

import React from 'react';
import { X } from 'lucide-react';
import { useFormStore } from '../../../entities/form-schema';
import { ElementSettingsForm } from '../../../features/element-settings';
import { FIELD_TYPE_META } from '../../../shared/config/fieldTypes';
import { FieldType } from '../../../shared/types';
import { Button } from '../../../shared/ui/Button';

/**
 * Правая панель настроек выбранного элемента.
 * Показывается только когда элемент выбран в режиме admin.
 */
export function ElementSettingsPanel() {
  const { getSelectedElement, selectElement, mode } = useFormStore();
  const selectedElement = getSelectedElement();

  if (mode !== 'admin' || !selectedElement) {
    return (
      <aside className="flex h-full w-72 flex-col items-center justify-center border-l border-gray-200 bg-gray-50">
        <p className="text-sm text-gray-400 text-center px-6">
          Выберите элемент на холсте для редактирования его настроек
        </p>
      </aside>
    );
  }

  const meta = FIELD_TYPE_META[selectedElement.type as FieldType];

  return (
    <aside className="flex h-full w-72 flex-col border-l border-gray-200 bg-white">
      {/* Шапка панели */}
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Настройки
          </p>
          <h2 className="text-sm font-semibold text-gray-800">{meta?.label ?? selectedElement.type}</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => selectElement(null)}
          aria-label="Закрыть настройки"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Форма настроек */}
      <div className="flex-1 overflow-y-auto">
        <ElementSettingsForm key={selectedElement.id} element={selectedElement} />
      </div>
    </aside>
  );
}
