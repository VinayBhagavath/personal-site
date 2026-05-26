import { Icons } from '@/components/icons'
import { withBasePath } from '@/lib/paths'
import type { ReactNode } from 'react'

/** Swap in your URLs here */
const BIO_LINKS = {
    films: 'https://letterboxd.com/vinayb7/',
    learning: 'https://arxiv.org/pdf/2504.03515',
}

function BioLink({
    href,
    children,
    className = 'hover:text-foreground',
}: {
    href: string
    children: ReactNode
    className?: string
}) {
    return (
        <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            className={`inline-block underline underline-offset-2 transition-all duration-200 ${className}`}
        >
            {children}
        </a>
    )
}

function BioWaveLink({ href, text }: { href: string; text: string }) {
    return (
        <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={text}
            className='bio-wave-link inline-block underline underline-offset-2 transition-colors duration-200'
        >
            {text.split('').map((letter, index) => (
                <span
                    key={`${letter}-${index}`}
                    aria-hidden='true'
                    className='bio-wave-letter inline-block'
                    style={{ animationDelay: `${index * 45}ms` }}
                >
                    {letter}
                </span>
            ))}
        </a>
    )
}

type Config = {
    name: string
    location: string
    avatar: string
    /** CSS object-position for the circular crop, e.g. "30% 40%" */
    avatarObjectPosition: string
    title: string
    siteUrl: string
    socials: {
        name: string
        url: string
        icon: keyof typeof Icons
    }[]
    description: string | JSX.Element
    descriptionRaw: string
    projects: {
        name: string
        description: string
        url?: string
        github?: string
        featured: boolean
    }[]
    blogs: {
        title: string
        description: string
        url: string
        featured: boolean
    }[]
    experience: {
        work: {
            role: string
            company: string
            link?: string
        }[]
    }
}

export const CONFIG: Config = {
    name: 'Vinayak Bhagavath',
    location: 'Los Altos, CA / Madison, WI',
    avatar: withBasePath('/images/headshot.jpeg'),
    avatarObjectPosition: '28% 38%',
    title: '',
    siteUrl: 'https://vinaybhagavath.github.io/personal-site',
    socials: [
        {
            name: 'GitHub',
            url: 'https://github.com/VinayBhagavath',
            icon: 'github',
        },
        {
            name: 'LinkedIn',
            url: 'https://www.linkedin.com/in/vinaybhagavath/',
            icon: 'linkedin',
        },
        {
            name: 'bhagavathvinay@gmail.com',
            url: 'mailto:bhagavathvinay@gmail.com',
            icon: 'email',
        },
        {
            name: 'Resume',
            url: '/resume.pdf',
            icon: 'resume',
        },
    ],
    description: (
        <>
            CS and DS student @{' '}
            <BioWaveLink href='https://www.cs.wisc.edu/' text='UW-Madison' />
            . Interested in Software Engineering, AI, and ML.
            <br />
            Also like watching{' '}
            <BioLink href={BIO_LINKS.films}>films</BioLink>, hiking, cycling, and{' '}
            <BioLink href={BIO_LINKS.learning}>learning</BioLink> new things.
        </>
    ),
    descriptionRaw:
        'CS and DS student @ UW-Madison. Interested in Software Engineering, AI, and ML. Also like watching films, hiking, and learning new things.',
    projects: [
        {
            name: 'RL Fine Tuning',
            description:
                'Experimenting with RL Fine Tuning for LLM mathematical reasoning. Python, PyTorch, HuggingFace',
            url: '',
            featured: true,
            github: 'https://github.com/VinayBhagavath/grpo-vs-dpo-llm-reasoning',
        },
        {
            name: 'AgentCheck',
            description: 'Multi-agent pipeline that reads your resume, discovers real open roles at companies that match your profile, scrapes live recruiter signals, drafts personalized outreach, and autonomously applies',
            featured: true,
            github: 'https://github.com/VinayBhagavath/Agent-Forge-AI-Hackathon',
        },
        {
            name: 'FinGuard AI',
            description: 'Monitor LLM API usage in real time. Detect cost anomalies, attribute spend to features/teams, and let an LLM explain why a cost spike happened',
            featured: false,
            github: 'https://github.com/VinayBhagavath/finguard',
        },
    ],
    blogs: [
        {
            title: 'In Progress',
            description: '',
            url: '',
            featured: true,
        },
    ],
    experience: {
        work: [
            {
                role: 'Software Engineer Intern',
                company: 'Anduril Partners',
                link: 'https://www.andurilpartners.ai/',
            },
            {
                role: 'Undergraduate Research Assistant',
                company: 'University of Wisconsin–Madison',
                link: 'https://pages.cs.wisc.edu/~jphanna/index.html',
            },
            {
                role: 'Software Engineer Intern',
                company: 'Keysight',
                link: 'https://www.keysight.com/us/en/home.html',
            },
        ],
    },
}
