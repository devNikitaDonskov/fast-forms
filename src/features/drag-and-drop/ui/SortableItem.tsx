// 'use client';

// import React from 'react';
// import { useSortable } from '@dnd-kit/sortable';
// import { CSS } from '@dnd-kit/utilities';
// import { cn } from '../../../shared/lib/cn';

// interface SortableItemProps {
//   id: string;
//   children: React.ReactNode;
//   isSelected?: boolean;
//   disabled?: boolean;
// }

// /**
//  * Обёртка для элемента холста, делающая его сортируемым через @dnd-kit.
//  * Предоставляет хендлер перетаскивания и визуальный оверлей.
//  */
// export function SortableItem({ id, children, isSelected, disabled }: SortableItemProps) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({
//     id,
//     disabled,
//     data: {
//       source: 'canvas',
//     },
//   });

//   const style: React.CSSProperties = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.4 : 1,
//   };

//   return (
//     <div
//       ref={setNodeRef}
//       style={style}
//       className={cn(
//         'relative rounded-lg border-2 transition-colors',
//         isSelected
//           ? 'border-indigo-500 shadow-md shadow-indigo-100'
//           : 'border-transparent hover:border-gray-200',
//         isDragging && 'z-50',
//       )}
//     >
//       {/* Хендлер перетаскивания — только иконка, не весь элемент */}
//       <button
//         {...attributes}
//         {...listeners}
//         aria-label="Перетащить элемент"
//         className={cn(
//           'absolute -left-3 top-1/2 -translate-y-1/2 z-10',
//           'flex h-6 w-6 cursor-grab items-center justify-center rounded',
//           'bg-white border border-gray-200 shadow-sm',
//           'opacity-0 group-hover:opacity-100 transition-opacity',
//           'focus:opacity-100',
//           isDragging && 'cursor-grabbing',
//         )}
//       >
//         <span className="text-gray-400 text-xs">⠿</span>
//       </button>
//       {children}
//     </div>
//   );
// }
'use client'

import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '../../../shared/lib/cn'
import { useFormStore } from '@/entities/form-schema'

interface SortableItemProps {
  id: string
  children: React.ReactNode
  isSelected?: boolean
  disabled?: boolean
}

/**
 * Обёртка для элемента холста, делающая его сортируемым через @dnd-kit.
 * Предоставляет хендлер перетаскивания и визуальный оверлей.
 */
export function SortableItem({ id, children, isSelected, disabled }: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled,
    data: {
      source: 'canvas',
    },
  })

  const { mode } = useFormStore()

  const style: React.CSSProperties = {
    // Используем CSS.Translate для сортировки списков (работает плавнее, чем Transform)
    transform: CSS.Translate.toString(transform),
    // Передаем transition только когда элемент НЕ перетаскивается, чтобы не было задержки за курсором
    transition: isDragging ? undefined : transition,
    opacity: isDragging ? 2 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        // Добавлен класс 'group' для работы ховера иконки.
        // Заменили универсальный transition-colors на точечные стили, чтобы не ломать анимацию dnd-kit.
        'relative rounded-lg border-2 group',
        isSelected
          ? 'border-indigo-500 shadow-md shadow-indigo-100'
          : 'border-transparent hover:border-gray-200',
        // Плавное изменение цвета рамки выносим отдельно, не затрагивая transform
        'transition-[border-color,box-shadow] duration-200',
        isDragging && 'z-50',
      )}
    >
      {/* Хендлер перетаскивания — только иконка, не весь элемент */}
      {mode === 'admin' && (
        <button
          {...attributes}
          {...listeners}
          aria-label="Перетащить элемент"
          className={cn(
            'absolute -left-3 top-1/2 -translate-y-1/2 z-10',
            'flex h-6 w-6 cursor-grab items-center justify-center rounded',
            'bg-white border border-gray-200 shadow-sm',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
            'focus:opacity-100',
            isDragging && 'cursor-grabbing',
          )}
        >
          <span className="text-gray-400 text-xs">⠿</span>
        </button>
      )}
      {children}
    </div>
  )
}
