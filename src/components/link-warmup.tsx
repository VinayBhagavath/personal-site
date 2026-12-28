'use client'

import { useEffect } from 'react'

const origins = new Set([
    'https://www.cs.wisc.edu',
    'https://github.com',
    'https://www.linkedin.com',
])

export default function LinkWarmup() {
    useEffect(() => {
        const warmed = new Set<string>()

        function warm(event: Event) {
            if (event instanceof PointerEvent && event.pointerType !== 'mouse') return
            if (!(event.target instanceof Element)) return

            const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
            if (!anchor || !origins.has(anchor.origin) || warmed.has(anchor.origin)) return

            warmed.add(anchor.origin)
            const hint = document.createElement('link')
            hint.rel = 'preconnect'
            hint.href = anchor.origin
            document.head.append(hint)
        }

        document.addEventListener('pointerover', warm, { passive: true })
        document.addEventListener('focusin', warm)
        return () => {
            document.removeEventListener('pointerover', warm)
            document.removeEventListener('focusin', warm)
        }
    }, [])

    return null
}
