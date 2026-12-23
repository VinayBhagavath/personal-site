import { withBasePath } from '@/lib/paths'

export const CONFIG = {
    name: 'Vinayak Bhagavath',
    location: 'Los Altos, CA',
    siteUrl: process.env.SITE_URL || 'https://vinaybhagavath.github.io/personal-site',
    descriptionRaw:
        'Vinayak Bhagavath studies computer science and data science at UW–Madison and works on reinforcement learning for robot soccer.',
    email: 'bhagavathvinay@gmail.com',
    socials: [
        { name: 'X', url: 'https://x.com/vinaybhagavath' },
        { name: 'GitHub', url: 'https://github.com/VinayBhagavath' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vinaybhagavath/' },
    ],
    work: [
        {
            company: 'Anduril Partners',
            role: 'Software engineering intern',
            link: 'https://www.andurilpartners.ai/',
            year: '2026',
            description: 'I worked on logging Outlook conversations in HubSpot and combining financial reports with news in a stock research tool.',
        },
        {
            company: 'Keysight',
            role: 'Software engineering intern',
            link: 'https://www.keysight.com/us/en/home.html',
            year: '2023',
            description: 'I fixed crashes in a MATLAB tool for optical imaging and worked on tests for laser interferometers.',
        },
    ],
    research: [
        {
            lab: 'Prediction & Action Lab',
            link: 'https://pages.cs.wisc.edu/~jphanna/index.html',
            year: '2026',
            role: 'Undergraduate research assistant',
            description:
                'At UW–Madison, I work with Prof. Josiah Hanna on robot soccer. I train policies in MuJoCo for RoboCup and built a first-person camera view to see what the robot sees when it loses track of the ball.',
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
    postcards: [
        {
            src: withBasePath('/images/san-francisco.webp'),
            alt: 'San Francisco skyline painted by Mitchell Johnson',
            position: '52% center',
        },
        {
            src: withBasePath('/images/headshot.jpeg'),
            alt: 'Vinayak standing in the sun on Sand Hill Road',
            position: '12% center',
        },
    ],
}
