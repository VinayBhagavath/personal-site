'use client'

import { CONFIG } from '@/config'
import Image from 'next/image'
import { useRef, useState } from 'react'

export default function Postcards() {
    const { postcards } = CONFIG
    const [index, setIndex] = useState(0)
    const startX = useRef<number | null>(null)
    const swiped = useRef(false)

    function turn(step: number) {
        setIndex(i => (i + step + postcards.length) % postcards.length)
    }

    return (
        <figure aria-label="Postcards">
            <button
                className="picture"
                aria-label="Show next picture"
                aria-describedby="postcard-description"
                title="Next picture"
                onClick={event => {
                    // A pointer swipe can also generate a click on release.
                    if (!swiped.current || event.detail === 0) turn(1)
                }}
                onKeyDown={event => {
                    if (event.key === 'ArrowLeft') turn(-1)
                    if (event.key === 'ArrowRight') turn(1)
                }}
                onPointerDown={event => {
                    if (!event.isPrimary || event.button !== 0) return
                    swiped.current = false
                    startX.current = event.clientX
                    event.currentTarget.setPointerCapture(event.pointerId)
                }}
                onPointerCancel={() => { startX.current = null }}
                onPointerUp={event => {
                    if (!event.isPrimary || startX.current === null) return
                    const distance = event.clientX - startX.current
                    startX.current = null
                    if (Math.abs(distance) < 45) return
                    swiped.current = true
                    turn(distance > 0 ? -1 : 1)
                }}
            >
                {postcards.map(({ src, position, alt }, i) => (
                    <Image
                        key={src}
                        src={src}
                        alt={alt}
                        draggable={false}
                        data-depth={(i - index + postcards.length) % postcards.length}
                        fill
                        priority={i === 0}
                        style={{ objectPosition: position }}
                    />
                ))}
            </button>
            <span className="sr-only" id="postcard-description" aria-live="polite">
                {postcards[index].alt}, {index + 1} of {postcards.length}
            </span>
        </figure>
    )
}
