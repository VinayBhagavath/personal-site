import { CONFIG } from '@/config'
import { ArrowUpRight } from 'lucide-react'
import Email from './email'

export default function Header() {
    return (
        <header>
            <h1>{CONFIG.name}</h1>
            <p className="location">
                <span>Vinayak · /vin-a-yak/</span>
                <span>{CONFIG.location}</span>
            </p>
            <p className="bio">
                I study computer science and data science at{' '}
                <a href="https://www.cs.wisc.edu/">UW–Madison</a>.
                I’m interested in software engineering, applied AI, and machine
                learning research, especially LLMs.
            </p>
            <nav aria-label="Contact and profiles">
                {CONFIG.socials.map(({ name, url }) => (
                    <a key={name} href={url}>
                        {name}<ArrowUpRight aria-hidden size={14} />
                    </a>
                ))}
                <Email address={CONFIG.email} />
            </nav>
        </header>
    )
}
