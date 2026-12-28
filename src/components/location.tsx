'use client'

import { withBasePath } from '@/lib/paths'
import { useState } from 'react'

export default function Location({ label }: { label: string }) {
    const [requested, setRequested] = useState(false)
    const [ready, setReady] = useState(false)

    return (
        <div className="location">
            <span
                className="location-label"
                onPointerEnter={event => {
                    if (event.pointerType === 'mouse') setRequested(true)
                }}
            >
                {label}
            </span>
            <div className="location-map" data-ready={ready} aria-hidden="true">
                <div className="map-surface">
                    {requested && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={withBasePath('/images/los-altos-map.svg')}
                            alt=""
                            width={240}
                            height={240}
                            decoding="async"
                            onLoad={() => setReady(true)}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
