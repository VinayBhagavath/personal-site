'use client'

import { withBasePath } from '@/lib/paths'
import { useEffect, useId, useRef, useState } from 'react'

export default function Location({ label }: { label: string }) {
    const id = useId()
    const region = useRef<HTMLDivElement>(null)
    const [preview, setPreview] = useState(false)
    const [pinned, setPinned] = useState(false)
    const [requested, setRequested] = useState(false)
    const [ready, setReady] = useState(false)
    const timer = useRef<number | undefined>(undefined)
    const open = preview || pinned

    useEffect(() => () => window.clearTimeout(timer.current), [])

    useEffect(() => {
        if (!open) return

        function dismiss() {
            setPreview(false)
            setPinned(false)
        }

        function onPointerDown(event: PointerEvent) {
            if (!region.current?.contains(event.target as Node)) dismiss()
        }

        function onKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') dismiss()
        }

        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        window.addEventListener('scroll', dismiss, { passive: true })
        return () => {
            document.removeEventListener('pointerdown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
            window.removeEventListener('scroll', dismiss)
        }
    }, [open])

    return (
        <div className="location" ref={region}>
            <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onPointerEnter={event => {
                    if (event.pointerType !== 'mouse' || pinned) return
                    setRequested(true)
                    timer.current = window.setTimeout(() => setPreview(true), 65)
                }}
                onPointerLeave={() => {
                    window.clearTimeout(timer.current)
                    setPreview(false)
                }}
                onClick={() => {
                    window.clearTimeout(timer.current)
                    setRequested(true)
                    setPreview(false)
                    setPinned(!pinned)
                }}
            >
                {label}
            </button>
            <div className="location-map" id={id} aria-hidden={!open} data-ready={ready} data-pinned={pinned}>
                <div className="map-surface">
                    {requested && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={withBasePath('/images/los-altos-map.svg')}
                            alt="Los Altos sits on the southern San Francisco Peninsula, between San Francisco and San Jose."
                            width={240}
                            height={240}
                            decoding="async"
                            onLoad={() => setReady(true)}
                        />
                    )}
                </div>
                {pinned && (
                    <details className="map-credit">
                        <summary aria-label="Map credits">i</summary>
                        <a href="https://openfreemap.org/">OpenFreeMap</a>
                        <a href="https://www.openmaptiles.org/">© OpenMapTiles</a>
                        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
                    </details>
                )}
            </div>
        </div>
    )
}
