import { CONFIG } from '@/config'

export default function Experience() {
    return (
        <section id="experience">
            <h2>Work &amp; research</h2>
            <ul>
                {CONFIG.experience.map(({ company, link, role, year }) => (
                    <li key={company}>
                        <a href={link}>{company}</a>
                        <span>{role}</span>
                        <time>{year}</time>
                    </li>
                ))}
            </ul>
        </section>
    )
}
