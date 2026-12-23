import { withBasePath } from '@/lib/paths'

export default function Blogs() {
    const href = withBasePath('/')
    return (
        <main>
            <meta httpEquiv="refresh" content={`0;url=${href}`} />
            <a href={href}>Back to the homepage</a>
        </main>
    )
}
