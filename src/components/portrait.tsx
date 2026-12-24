'use client'

import { useState, type ReactNode } from 'react'
import { withBasePath } from '@/lib/paths'

export default function Portrait({ children }: { children: ReactNode }) {
    const [showPainting, setShowPainting] = useState(false)

    return (
        <aside className="portrait">
            <button
                type="button"
                className="photo-stack"
                aria-label={showPainting ? 'Show portrait' : 'Show Rosewood Sand Hill painting'}
                data-painting={showPainting}
                onClick={() => setShowPainting(!showPainting)}
            >
                <span className="photo-card photo-card--portrait">{children}</span>
                <span className="photo-card photo-card--painting">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={withBasePath('/images/sand-hill-440.avif')}
                        srcSet={`${withBasePath('/images/sand-hill-240.avif')} 240w, ${withBasePath('/images/sand-hill-440.avif')} 440w, ${withBasePath('/images/sand-hill-840.avif')} 840w`}
                        sizes="(max-width: 800px) 96px, 410px"
                        alt=""
                        width={840}
                        height={1176}
                        decoding="async"
                        fetchPriority="low"
                    />
                    {showPainting && <span className="painting-credit">Rosewood Sand Hill · GPT‑6.2 Sol</span>}
                </span>
            </button>
        </aside>
    )
}
