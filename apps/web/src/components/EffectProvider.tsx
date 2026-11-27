import React, { useMemo, useState } from 'react'

import { EffectContext } from '@/lib/effect'
import { ThemeAnimationType } from '@space-man/react-theme-animation'

export function EffectProvider({
  children,
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  const [effect, setEffect] = useState<ThemeAnimationType>(
    ThemeAnimationType.CIRCLE,
  )

  const value = useMemo(() => ({ effect, setEffect }), [effect])

  return <EffectContext value={value}>{children}</EffectContext>
}
