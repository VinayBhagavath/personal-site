import { withBasePath } from '@/lib/paths'

export const CONFIG = {
    name: 'Vinayak Bhagavath',
    location: 'Los Altos, CA / Madison, WI',
    siteUrl: process.env.SITE_URL || 'https://vinaybhagavath.github.io/personal-site',
    descriptionRaw:
        'Vinayak Bhagavath studies computer science and data science at UW–Madison and works on reinforcement learning for robot soccer.',
    socials: [
        { name: 'Twitter', url: 'https://x.com/vinaybhagavath' },
        { name: 'Email', url: 'mailto:bhagavathvinay@gmail.com' },
        { name: 'GitHub', url: 'https://github.com/VinayBhagavath' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vinaybhagavath/' },
        { name: 'Résumé', url: withBasePath('/resume.pdf') },
    ],
    experience: [
        {
            company: 'Anduril Partners',
            role: 'Software engineering intern',
            link: 'https://www.andurilpartners.ai/',
            year: '2026',
        },
        {
            company: 'Prediction & Action Lab',
            role: 'Research assistant',
            link: 'https://pages.cs.wisc.edu/~jphanna/index.html',
            year: '2026',
        },
        {
            company: 'Keysight',
            role: 'Software engineering intern',
            link: 'https://www.keysight.com/us/en/home.html',
            year: '2023',
        },
    ],
    projects: [
        {
            name: 'GRPO vs. DPO',
            description: 'Two ways to teach Qwen to solve math problems.',
            github: 'https://github.com/VinayBhagavath/grpo-vs-dpo-llm-reasoning',
        },
        {
            name: 'AgentCheck',
            description: 'A job search agent that starts with your résumé.',
            github: 'https://github.com/VinayBhagavath/Agent-Forge-AI-Hackathon',
        },
        {
            name: 'FinGuard',
            description: 'Tracing unexpected spikes in LLM API costs.',
            github: 'https://github.com/VinayBhagavath/finguard',
        },
    ],
    postcards: [
        {
            src: withBasePath('/images/san-francisco.webp'),
            alt: 'The San Francisco skyline painted in sky blue, ochre and brick red',
            caption: 'San Francisco',
            credit: 'Mitchell Johnson',
            position: '52% center',
        },
        {
            src: withBasePath('/images/headshot.jpeg'),
            alt: 'Vinayak standing in the sun on Sand Hill Road',
            caption: 'Sand Hill Road',
            credit: 'Menlo Park, CA',
            position: '12% center',
        },
    ],
}
