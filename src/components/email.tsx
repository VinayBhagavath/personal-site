'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Email({ address }: { address: string }) {
    const status = useRef<HTMLSpanElement>(null)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (!message) return
        if (message === address) {
            if (status.current) window.getSelection()?.selectAllChildren(status.current)
            return
        }
        const timer = window.setTimeout(() => setMessage(''), 2400)
        return () => window.clearTimeout(timer)
    }, [address, message])

    async function copy() {
        try {
            await navigator.clipboard.writeText(address)
            setMessage('Copied')
        } catch {
            setMessage(address)
        }
    }

    return (
        <span className="email" data-copy-failed={message === address}>
            <a href={`mailto:${address}`} aria-label={`Email ${address}`}>
                <span className="email-address">{address}</span>
                <span className="email-label">email</span>
            </a>
            <button aria-label="Copy email address" title="Copy email address" onClick={copy}>
                {message === 'Copied' ? <Check size={15} /> : <Copy size={14} />}
            </button>
            <span ref={status} role="status">{message}</span>
        </span>
    )
}
