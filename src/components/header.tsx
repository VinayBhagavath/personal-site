import { CONFIG } from '@/config'
import { ArrowUpRight } from 'lucide-react'
import Email from './email'

export default function Header() {
    return (
        <header>
            <h1>{CONFIG.name}</h1>
            <p className="location">{CONFIG.location}</p>
            <p className="bio">
                I study computer science and data science at{' '}
                <a href="https://www.cs.wisc.edu/">UW–Madison</a>.
                In the lab, I teach robots to play soccer.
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
