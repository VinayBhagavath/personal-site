'use client'

import { CONFIG } from '@/config'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

type AvatarPreviewProps = {
    className?: string
    width: number
    height: number
}

export function AvatarPreview({ className, width, height }: AvatarPreviewProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [mounted, setMounted] = useState(false)

    const open = useCallback(() => setIsOpen(true), [])
    const close = useCallback(() => setIsOpen(false), [])

    useEffect(() => setMounted(true), [])

    useEffect(() => {
        if (!isOpen) return

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close()
        }

        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth

        document.body.style.overflow = 'hidden'
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`
        }
        window.addEventListener('keydown', onKeyDown)
        return () => {
            document.body.style.overflow = ''
            document.body.style.paddingRight = ''
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [isOpen, close])

    const lightbox =
        isOpen && mounted
            ? createPortal(
                  <div
                      className='avatar-lightbox fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center p-4 pt-12'
                      role='dialog'
                      aria-modal='true'
                      aria-label={`${CONFIG.name} photo`}
                      onClick={close}
                  >
                      <Image
                          src={CONFIG.avatar}
                          alt={`${CONFIG.name} — full photo`}
                          width={1200}
                          height={900}
                          className='avatar-lightbox-image pointer-events-none max-h-[min(85vh,800px)] w-auto max-w-[min(92vw,1000px)] rounded-lg object-contain shadow-lg'
                      />
                  </div>,
                  document.body
              )
            : null

    return (
        <>
            <button
                type='button'
                onClick={isOpen ? close : open}
                className={cn(
                    'shrink-0 rounded-full transition-transform duration-300 ease-out hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    className
                )}
                aria-label={
                    isOpen
                        ? 'Close photo preview'
                        : `View full photo of ${CONFIG.name}`
                }
                aria-expanded={isOpen}
            >
                <Image
                    src={CONFIG.avatar}
                    alt={CONFIG.name}
                    width={width}
                    height={height}
                    priority
                    className='size-full rounded-full border border-border/60 object-cover'
                    style={{ objectPosition: CONFIG.avatarObjectPosition }}
                />
            </button>

            {lightbox}
        </>
    )
}
