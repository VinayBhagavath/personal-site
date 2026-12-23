import Experience from '@/components/experience'
import Header from '@/components/header'
import Postcards from '@/components/postcards'
import { CONFIG } from '@/config'

export default function Home() {
    return (
        <main className="homepage">
            <Header />
            <Postcards />
            <Experience />
            <section id="projects">
                <h2>Projects</h2>
                <ul>
                    {CONFIG.projects.map(({ name, github, description }) => (
                        <li key={name}>
                            <a href={github}>{name}</a>
                            <span>{description}</span>
                        </li>
                    ))}
                </ul>
            </section>
            <section id="elsewhere">
                <h2>Elsewhere</h2>
                <p>
                    I like cycling, hiking, and keeping a{' '}
                    <a href="https://letterboxd.com/vinayb7/">film diary</a>.
                </p>
            </section>
        </main>
    )
}
