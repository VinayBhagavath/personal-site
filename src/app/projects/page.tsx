import { withBasePath } from '@/lib/paths'

export default function Projects() {
    const href = withBasePath('/#projects')
    return (
        <main>
            <meta httpEquiv="refresh" content={`0;url=${href}`} />
            <a href={href}>View projects</a>
        </main>
    )
}
