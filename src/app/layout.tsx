import { SiteDecor } from '@/components/site-decor'
import { ThemeProvider } from '@/components/theme-provider'
import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { Inter as FontSans } from 'next/font/google'
import './globals.css'

const fontSans = FontSans({
    subsets: ['latin'],
    variable: '--font-sans',
})

export const metadata: Metadata = {
    metadataBase: new URL(CONFIG.siteUrl),
    title: {
        default: CONFIG.name,
        template: `${CONFIG.name} | %s`,
    },
    description: CONFIG.descriptionRaw,
    icons: {
        icon: withBasePath('/icon.jpeg'),
        apple: withBasePath('/icon.jpeg'),
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang='en' suppressHydrationWarning>
            <body
                className={cn(
                    'min-h-screen bg-background font-sans antialiased',
                    fontSans.variable
                )}
            >
                <SiteDecor />
                <ThemeProvider
                    attribute='class'
                    defaultTheme='dark'
                    enableSystem
                    disableTransitionOnChange
                >
                    <main className='relative z-10 mx-auto max-w-xl py-8 pb-12 md:pt-16'>
                        {children}
                    </main>
                </ThemeProvider>
            </body>
        </html>
    )
}
