import { create } from 'zustand';

interface DragState {
  activeId: string | null;
  dragSource: 'palette' | 'canvas' | null;
  setActiveId: (id: string | null) => void;
  setDragSource: (source: 'palette' | 'canvas' | null) => void;
  clearDrag: () => void;
}

/** Локальный стор для UI-состояния drag-and-drop (не персистируется) */
export const useDragState = create<DragState>((set) => ({
  activeId: null,
  dragSource: null,
  setActiveId: (id) => set({ activeId: id }),
  setDragSource: (source) => set({ dragSource: source }),
  clearDrag: () => set({ activeId: null, dragSource: null }),
}));
