'use client'

import { useState } from 'react'

export default function Bicycle() {
    const [away, setAway] = useState(false)
    return (
        <span className="ride">
            <button
                aria-label={away ? 'Ride back' : 'Take a bike ride'}
                title={away ? 'Ride back' : 'Take a bike ride'}
                onClick={() => setAway(!away)}
                data-away={away}
            >
                <svg viewBox="0 0 46 30" width="42" height="28" aria-hidden
                    fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65">
                    <g stroke="#303c3b">
                        <circle cx="10" cy="20" r="8" />
                        <circle cx="36" cy="20" r="8" />
                    </g>
                    <path d="M10 20 18 9 23 20H10L22 21 31 8 18 9 16 5M36 20 29 4" stroke="#ba482f" strokeWidth="2" />
                    <path d="M13 5h6M29 4h5q4 0 1 4M21 17l3 6h2" stroke="#303c3b" />
                    <circle cx="22" cy="20" r="2" fill="#d29929" />
                    <path d="M4 9h8l1-5H3z" fill="#c48939" />
                    <path d="M6 4 3 1m5 3L9 1m1 3 3-2" stroke="#368267" strokeWidth="2" />
                </svg>
            </button>
        </span>
    )
}
