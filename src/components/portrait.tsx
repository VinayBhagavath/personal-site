'use client'

import { ArrowLeftRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { withBasePath } from '@/lib/paths'

export default function Portrait({ children }: { children: ReactNode }) {
    const [showPainting, setShowPainting] = useState(false)

    return (
        <aside className="portrait">
            <div hidden={showPainting}>{children}</div>
            {showPainting && (
                <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={withBasePath('/images/north-beach.avif')}
                        alt="Color-block painting of San Francisco rooftops and the Transamerica Pyramid"
                        width={1000}
                        height={1500}
                    />
                    <figcaption>Painted in code by GPT‑6.2 Sol</figcaption>
                </figure>
            )}
            <button
                type="button"
                aria-label={showPainting ? 'Show portrait' : 'Show San Francisco painting'}
                title={showPainting ? 'Show portrait' : 'Show painting'}
                onClick={() => setShowPainting(!showPainting)}
            >
                <ArrowLeftRight aria-hidden="true" size={15} />
            </button>
        </aside>
    )
}
