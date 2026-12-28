import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import { ArrowUpRight } from 'lucide-react'
import Email from './email'
import Location from './location'

export default function Header() {
    return (
        <header>
            <div className="identity">
                <h1>{CONFIG.name}</h1>
                <Location label={CONFIG.location} />
            </div>
            <p className="bio">
                I study CS and data science at{' '}
                <a href="https://www.cs.wisc.edu/">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="brand-mark school-crest" src={withBasePath('/images/marks/wisconsin.svg')} alt="" width={11} height={17} />
                    UW–Madison
                </a>.
                I’m interested in software engineering, applied AI, and LLM research.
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
