import React from 'react'
import { DndProvider } from '../../features/drag-and-drop'
import { ExportImportToolbar } from '../../features/export-import-json'
import { PreviewModeToggle } from '../../features/preview-mode'
import { ElementsPalette } from '../../widgets/elements-palette'
import { FormBuilderCanvas } from '../../widgets/form-builder-canvas'
import { ElementSettingsPanel } from '../../widgets/element-settings-panel'

/**
 * Страница конструктора форм.
 * Компонует виджеты по макету: левая панель | холст | правая панель.
 * Оборачивает всё в DndProvider.
 */
export function BuilderPage() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100">
      {/* Шапка */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-indigo-700 uppercase">Fast Forms</span>
          <span className="hidden text-xs text-gray-400 sm:block">Конструктор форм</span>
        </div>
        <div className="flex items-center gap-2">
          <PreviewModeToggle />
          <div className="mx-2 h-5 w-px bg-gray-200" />
          <ExportImportToolbar />
        </div>
      </header>

      {/* Основная область */}
      <DndProvider>
        <div className="flex flex-row overflow-hidden">
          {/* Левая панель — палитра элементов */}
          <ElementsPalette />

          {/* Центр — холст */}
          <FormBuilderCanvas />

          {/* Правая панель — настройки элемента */}
          <ElementSettingsPanel />
        </div>
      </DndProvider>
    </div>
  )
}

export default BuilderPage
