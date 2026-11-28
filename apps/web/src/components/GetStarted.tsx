import * as Dialog from '@radix-ui/react-dialog'
import { clsx } from 'clsx'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from 'motion/react'
import React, { useState } from 'react'

import { dialogMotion, shouldCloseSheet } from '@/lib/dialog-motion'
import type { FrameworkId } from '@/lib/site'
import { text } from '@/lib/text'
import { useIsPhone } from '@/lib/use-is-phone'

import { PromptPanel } from './get-started/PromptPanel'

const overlayIn = { opacity: 1, transition: { duration: 0.2 } }

const overlayOut = { opacity: 0, transition: { duration: 0.2 } }

export function GetStarted({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  const [open, setOpen] = useState(false)
  const [framework, setFramework] = useState<FrameworkId>('next')
  const phone = useIsPhone()
  const reduced = useReducedMotion() === true
  const dragControls = useDragControls()
  const motionProps = dialogMotion(phone, reduced)
  const draggable = phone && !reduced

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={clsx('press btn btn-primary', className)}>
        {text.getStarted}
      </Dialog.Trigger>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className='bg-backdrop backdrop-blur-hairline fixed inset-0 z-40'
                initial={{ opacity: 0 }}
                animate={overlayIn}
                exit={overlayOut}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onOpenAutoFocus={(event) => {
                if (phone) event.preventDefault()
              }}
            >
              <motion.div
                initial={motionProps.initial}
                animate={motionProps.animate}
                exit={motionProps.exit}
                drag={draggable ? 'y' : false}
                dragListener={false}
                dragControls={dragControls}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 1 }}
                onDragEnd={(_event, info) => {
                  if (shouldCloseSheet(info.offset.y, info.velocity.y)) {
                    setOpen(false)
                  }
                }}
                className={clsx(
                  'bg-overlay text-ink-12 shadow-modal fixed z-50 flex flex-col outline-none',
                  phone
                    ? 'max-h-sheet rounded-t-sheet pb-safe-sheet inset-x-0 bottom-0'
                    : 'max-h-dialog w-dialog rounded-feature top-1/2 left-1/2',
                )}
              >
                <PromptPanel
                  phone={phone}
                  framework={framework}
                  onFrameworkChange={setFramework}
                  onClose={() => {
                    setOpen(false)
                  }}
                  onDragStart={(event) => {
                    if (draggable) dragControls.start(event)
                  }}
                />
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  )
}
