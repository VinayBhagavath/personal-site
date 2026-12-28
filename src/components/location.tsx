'use client'

import { withBasePath } from '@/lib/paths'
import { useEffect, useId, useRef, useState } from 'react'

export default function Location({ label }: { label: string }) {
    const id = useId()
    const region = useRef<HTMLDivElement>(null)
    const [preview, setPreview] = useState(false)
    const [pinned, setPinned] = useState(false)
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
        <div
            className="location"
            ref={region}
            onPointerLeave={() => {
                window.clearTimeout(timer.current)
                setPreview(false)
            }}
        >
            <button
                type="button"
                aria-expanded={open}
                aria-controls={open ? id : undefined}
                onPointerEnter={event => {
                    if (event.pointerType !== 'mouse' || pinned) return
                    timer.current = window.setTimeout(() => setPreview(true), 450)
                }}
                onClick={() => {
                    window.clearTimeout(timer.current)
                    setPreview(false)
                    setPinned(!pinned)
                }}
            >
                {label}
            </button>
            {open && (
                <div className="location-map" id={id} data-ready={ready}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={withBasePath('/images/los-altos-map.avif')}
                        alt="Los Altos sits on the southern San Francisco Peninsula, between San Francisco and San Jose."
                        width={480}
                        height={480}
                        decoding="async"
                        onLoad={() => setReady(true)}
                    />
                    <div className="map-credit">
                        <a href="https://openfreemap.org/">OpenFreeMap</a>
                        <a href="https://www.openmaptiles.org/">© OpenMapTiles</a>
                        <a href="https://www.openstreetmap.org/copyright">© OSM</a>
                    </div>
                </div>
            )}
        </div>
    )
}
