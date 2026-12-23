'use client'

import { CONFIG } from '@/config'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function Postcards() {
    const { postcards } = CONFIG
    const [index, setIndex] = useState(0)
    const current = postcards[index]

    function turn(step: number) {
        setIndex(i => (i + step + postcards.length) % postcards.length)
    }

    return (
        <figure aria-label="Postcards">
            <button
                className="picture"
                aria-label={`${current.alt}. Show next postcard`}
                onClick={() => turn(1)}
            >
                {postcards.map(({ src, position, alt }, i) => (
                    <Image
                        key={src}
                        src={src}
                        alt={alt}
                        aria-hidden={i !== index}
                        fill
                        priority={i === 0}
                        style={{ objectPosition: position }}
                    />
                ))}
            </button>
            <figcaption>
                <span aria-live="polite" aria-atomic="true">
                    <em>{current.caption}</em> · {current.credit}
                </span>
                <div className="controls">
                    <button aria-label="Previous image" onClick={() => turn(-1)}>
                        <ArrowLeft aria-hidden size={18} />
                    </button>
                    <span>{index + 1} / {postcards.length}</span>
                    <button aria-label="Next image" onClick={() => turn(1)}>
                        <ArrowRight aria-hidden size={18} />
                    </button>
                </div>
            </figcaption>
        </figure>
    )
}
