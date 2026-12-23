'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Email({ address }: { address: string }) {
    const link = useRef<HTMLAnchorElement>(null)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (!message) return
        const timer = window.setTimeout(() => setMessage(''), 2400)
        return () => window.clearTimeout(timer)
    }, [message])

    async function copy() {
        try {
            await navigator.clipboard.writeText(address)
            setMessage('Copied')
        } catch {
            if (link.current) window.getSelection()?.selectAllChildren(link.current)
            setMessage('Select and copy the address')
        }
    }

    return (
        <span className="email">
            <a href={`mailto:${address}`} ref={link}>{address}</a>
            <button aria-label="Copy email address" title="Copy email address" onClick={copy}>
                {message === 'Copied' ? <Check size={15} /> : <Copy size={14} />}
            </button>
            <span role="status">{message}</span>
        </span>
    )
}
