import React from 'react'

import { Guides } from './code/Guides'
import { Install } from './code/Install'
import { Usage } from './code/Usage'
import { ColorDemo } from './demos/ColorDemo'
import { EffectDemo } from './demos/EffectDemo'
import { HookDemo } from './demos/HookDemo'
import { OriginDemo } from './demos/OriginDemo'
import { Hero } from './Hero'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function HomePage(): React.JSX.Element {
  return (
    <div className='mx-auto flex w-full max-w-[640px] flex-col gap-12 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[max(32px,env(safe-area-inset-bottom))] md:gap-14 md:px-6'>
      <SiteHeader />
      <Hero />
      <Guides />
      <section
        aria-label='Live demos'
        className='grid gap-x-3 gap-y-6 md:grid-cols-2'
      >
        <EffectDemo />
        <ColorDemo />
        <OriginDemo />
        <HookDemo />
      </section>
      <Install />
      <Usage />
      <SiteFooter />
    </div>
  )
}
