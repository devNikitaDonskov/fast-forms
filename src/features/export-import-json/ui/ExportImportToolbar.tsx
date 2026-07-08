'use client';

import React, { useRef, useState } from 'react';
import { Download, Upload, Copy, Check } from 'lucide-react';
import { useFormStore } from '../../../entities/form-schema';
import { Button } from '../../../shared/ui/Button';
import { exportSchemaToJson, importSchemaFromFile, serializeSchema } from '../lib/io';

/**
 * Панель кнопок экспорта и импорта JSON.
 * Размещается в шапке конструктора.
 */
export function ExportImportToolbar() {
  const { schema, loadSchema } = useFormStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const handleExport = () => {
    exportSchemaToJson(schema);
  };

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(serializeSchema(schema));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportError(null);
    const result = await importSchemaFromFile(file);

    if (result.success) {
      loadSchema(result.schema);
    } else {
      setImportError(result.error);
    }

    // Сбрасываем input чтобы можно было загрузить тот же файл снова
    e.target.value = '';
  };

  return (
    <div className="flex items-center gap-2">
      {importError && (
        <span className="text-sm text-red-600 max-w-xs truncate" title={importError}>
          {importError}
        </span>
      )}

      <Button variant="ghost" size="sm" onClick={handleCopyJson}>
        {copied ? (
          <Check className="h-4 w-4 text-green-600" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
        <span className="ml-1.5">{copied ? 'Скопировано' : 'Копировать JSON'}</span>
      </Button>

      <Button variant="secondary" size="sm" onClick={handleImportClick}>
        <Upload className="h-4 w-4" />
        <span className="ml-1.5">Импорт</span>
      </Button>

      <Button variant="primary" size="sm" onClick={handleExport}>
        <Download className="h-4 w-4" />
        <span className="ml-1.5">Экспорт JSON</span>
      </Button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Импортировать JSON-схему"
      />
    </div>
  );
}
