export const CONFIG = {
    name: 'Vinayak Bhagavath',
    location: 'Los Altos, CA',
    siteUrl: process.env.SITE_URL || 'https://vinaybhagavath.github.io/personal-site',
    descriptionRaw:
        'Vinayak Bhagavath studies computer science and data science at UW–Madison and is interested in software engineering, applied AI, and LLM research.',
    email: 'bhagavathvinay@gmail.com',
    socials: [
        { name: 'X', url: 'https://x.com/vinaybhagavath' },
        { name: 'GitHub', url: 'https://github.com/VinayBhagavath' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vinaybhagavath/' },
    ],
    work: [
        {
            company: 'Anduril Partners',
            mark: '/images/marks/anduril.png',
            role: 'SWE intern · First intern under Goldman Sachs Asset Management’s former CDO',
            link: 'https://www.andurilpartners.ai/',
            year: '2026',
        },
        {
            company: 'Keysight',
            mark: '/images/marks/keysight.png',
            role: 'SWE intern · Semiconductor Infrastructure Solutions R&D',
            link: 'https://www.keysight.com/us/en/home.html',
            year: '2023',
        },
    ],
    research: [
        {
            lab: 'Prediction & Action Lab',
            link: 'https://pages.cs.wisc.edu/~jphanna/index.html',
            year: '2026',
            role: 'Prof. Josiah Hanna · RoboCup',
        },
    ],
    projects: [
        {
            name: 'HanabiExp',
            category: 'research',
            context: 'Research',
            description: 'Does structured memory help LLMs cooperate in Hanabi?',
            github: 'https://github.com/VinayBhagavath/hanabi-structured-memory',
        },
        {
            name: 'Rezn',
            category: 'software',
            context: 'WeaveHacks 4 · Best Use of Redis',
            description: 'A music generator that learns from the tracks you pick.',
            github: 'https://github.com/gorajing/rezn-ai',
        },
        {
            name: 'Surface',
            category: 'software',
            context: 'xAI Hackathon',
            description: 'Tracks new evidence on DNA variants with uncertain effects.',
            github: 'https://github.com/VinayBhagavath/Surface',
        },
    ],
}
