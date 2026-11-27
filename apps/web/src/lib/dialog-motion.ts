const ease = [0.23, 1, 0.32, 1] as const

const drawerEase = [0.32, 0.72, 0, 1] as const

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

const sheetFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

const modal = {
  initial: {
    opacity: 0,
    transform: 'translate(-50%, calc(-50% + 16px))',
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    transform: 'translate(-50%, -50%)',
    filter: 'blur(0px)',
    transition: { duration: 0.24, ease },
  },
  exit: {
    opacity: 0,
    transform: 'translate(-50%, calc(-50% + 8px))',
    filter: 'blur(4px)',
    transition: { duration: 0.2, ease },
  },
}

const sheet = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { duration: 0.32, ease: drawerEase } },
  exit: { y: '100%', transition: { duration: 0.2, ease: drawerEase } },
}

export function dialogMotion(
  phone: boolean,
  reduced: boolean,
): typeof modal | typeof sheet | typeof fade {
  if (phone) return reduced ? sheetFade : sheet

  return reduced ? fade : modal
}

export function shouldCloseSheet(offsetY: number, velocityY: number): boolean {
  return offsetY > Math.min(64, window.innerHeight * 0.15) || velocityY > 110
}
