import React from 'react'

export function SheetHandle({
  onClose,
  onDragStart,
}: Readonly<{
  onClose: () => void
  onDragStart: (event: Readonly<React.PointerEvent>) => void
}>): React.JSX.Element {
  return (
    <button
      type='button'
      aria-label='Close'
      onClick={onClose}
      onPointerDown={onDragStart}
      className='mx-auto grid h-11 w-24 shrink-0 cursor-grab touch-none place-items-center'
    >
      <span className='bg-raised dark:bg-ink-6 h-[5px] w-9 rounded-full shadow-[var(--shadow-button)]' />
    </button>
  )
}
