'use client'

import { useEffect, useId, useRef, useState } from 'react'

export default function Location({ label }: { label: string }) {
    const id = useId()
    const button = useRef<HTMLButtonElement>(null)
    const [preview, setPreview] = useState(false)
    const [pinned, setPinned] = useState(false)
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
            if (!button.current?.contains(event.target as Node)) dismiss()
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
        <div className="location">
            <button
                type="button"
                ref={button}
                aria-expanded={open}
                aria-controls={open ? id : undefined}
                onPointerEnter={event => {
                    if (event.pointerType !== 'mouse' || pinned) return
                    timer.current = window.setTimeout(() => setPreview(true), 450)
                }}
                onPointerLeave={() => {
                    window.clearTimeout(timer.current)
                    setPreview(false)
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
                <div className="location-map" id={id}>
                    <svg viewBox="0 0 192 192" role="img" aria-label="Los Altos sits on the southern San Francisco Peninsula, southeast of San Francisco and northwest of San Jose.">
                        <rect width="192" height="192" fill="#f7f5ed" />
                        {/* North-up, simplified coastline and bay. */}
                        <path fill="#dbeaf0" d="M0 0h16l8 19 11 9 4 9-4 14 1 15 5 15-4 18 5 19 10 11 9 21 12 13 8 29H0ZM47 0h20l3 10-4 7 9 9-1 7 10 5 5 10 2 10 8 10 2 12 11 10 3 11 15 15-1 9-10 1-7-8-10-4-6-9-10-4-7-13-10-7-3-13-10-7-2-12-8-5-6-3 5-5 7 1 6-7-7-10 3-7-7-9Z" />
                        <path fill="#e5ead8" d="m52 108 10-7 11 9 6 19 13 14 9 21 16 13 2 15H84l-8-29-13-15-8-21Zm90-71 15-10 23 3 12 12v45l-14-5-9-18-18-7Z" />
                        <path fill="none" stroke="#b8b4a2" strokeWidth="1" strokeDasharray="2 3" d="M48 51 57 74 69 88 82 108 96 124 104 141 124 149 150 160" />
                        <g fill="#6d7679" fontSize="8.5" fontFamily="system-ui, sans-serif">
                            <text x="11" y="55">San Francisco</text>
                            <text x="93" y="49">Oakland</text>
                            <text x="101" y="81" fill="#577689" fontStyle="italic">San Francisco</text>
                            <text x="114" y="92" fill="#577689" fontStyle="italic">Bay</text>
                            <text x="145" y="174">San Jose</text>
                        </g>
                        <g fill="#777c78">
                            <circle cx="48" cy="59" r="2" />
                            <circle cx="89" cy="48" r="2" />
                            <circle cx="150" cy="160" r="2" />
                        </g>
                        <path fill="#ad554a" stroke="#fffaf1" strokeWidth="1.5" d="M104 142q-8-8-8-13a8 8 0 1 1 16 0q0 5-8 13Z" />
                        <circle cx="104" cy="129" r="2.6" fill="#fffaf1" />
                        <text x="92" y="152" textAnchor="end" fill="#913d35" fontSize="10.5" fontWeight="600" fontFamily="system-ui, sans-serif">Los Altos</text>
                        <path d="m172 23 3-8 3 8-3-2Z" fill="#6d7679" />
                        <text x="175" y="33" textAnchor="middle" fill="#6d7679" fontSize="7" fontFamily="system-ui, sans-serif">N</text>
                    </svg>
                </div>
            )}
        </div>
    )
}
