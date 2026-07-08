'use client';

import React from 'react';
import { Eye, Pencil } from 'lucide-react';
import { useFormStore } from '../../../entities/form-schema';
import { Button } from '../../../shared/ui/Button';
import { AppMode } from '../../../shared/types';

export function PreviewModeToggle() {
  const { mode, setMode } = useFormStore();

  const handleToggle = () => {
    const next: AppMode = mode === 'admin' ? 'preview' : 'admin';
    setMode(next);
  };

  return (
    <Button
      variant={mode === 'preview' ? 'secondary' : 'ghost'}
      size="sm"
      onClick={handleToggle}
    >
      {mode === 'admin' ? (
        <>
          <Eye className="h-4 w-4" />
          <span className="ml-1.5">Предпросмотр</span>
        </>
      ) : (
        <>
          <Pencil className="h-4 w-4" />
          <span className="ml-1.5">Редактор</span>
        </>
      )}
    </Button>
  );
}
