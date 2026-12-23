import Bicycle from '@/components/bicycle'
import Experience from '@/components/experience'
import Films from '@/components/films'
import Header from '@/components/header'
import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'

// Static export serves pre-encoded AVIF variants directly from Pages.
function variants(name: string, widths: number[]) {
    return widths.map(width =>
        `${withBasePath(`/images/${name}-${width}.avif`)} ${width}w`
    ).join(', ')
}

export default function Home() {
    return (
        <>
            <main className="homepage">
                <Header />
                <aside className="portrait">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={withBasePath('/images/vinayak-800.avif')}
                        srcSet={variants('vinayak', [520, 800])}
                        sizes="(max-width: 800px) 145px, 660px"
                        alt="Vinayak Bhagavath on Sand Hill Road"
                        width={800} height={600} fetchPriority="high"
                    />
                </aside>
                <Experience />
                <section id="elsewhere">
                    <div className="pastimes">
                        <h2>Elsewhere</h2>
                        <Bicycle />
                    </div>
                    <p>
                        I like learning new things, cycling, hiking, and keeping a{' '}
                        <a href="https://letterboxd.com/vinayb7/">film diary</a>.
                        I spend a lot of time wandering around{' '}
                        <a href="https://www.google.com/maps/@37.7749,-122.4194,12z">Google Maps</a>.
                    </p>
                    <Films />
                    <p>
                        feel free to <a href={`mailto:${CONFIG.email}`}>reach out</a>,
                        always looking for good convos!
                    </p>
                </section>
            </main>
            <footer>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={withBasePath('/images/bay-1600.avif')}
                    srcSet={variants('bay', [960, 1600, 2172])}
                    sizes="(max-width: 680px) 680px, 100vw"
                    alt="Painted view across San Francisco Bay toward the city and Bay Bridge"
                    width={2172} height={288}
                />
            </footer>
        </>
    )
}
