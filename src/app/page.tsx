import Bicycle from '@/components/bicycle'
import Experience from '@/components/experience'
import Films from '@/components/films'
import Header from '@/components/header'
import LinkWarmup from '@/components/link-warmup'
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
            <LinkWarmup />
            <main className="homepage">
                <div className="main-column">
                    <Header />
                    <Experience />
                </div>
                <div className="side-column">
                    <aside className="portrait">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={withBasePath('/images/portrait-420.avif')}
                            srcSet={variants('portrait', [180, 240, 300, 420, 520, 820, 1080])}
                            sizes="(max-width: 600px) and (max-height: 720px) 48px, (max-width: 600px) 60px, (max-width: 800px) 96px, 410px"
                            alt="Vinayak Bhagavath on Sand Hill Road"
                            width={420} height={586} fetchPriority="high"
                        />
                    </aside>
                    <section id="elsewhere">
                        <div className="pastimes">
                            <h2>Elsewhere</h2>
                            <Bicycle />
                        </div>
                        <p>
                            I cycle, hike, keep a{' '}
                            <a href="https://letterboxd.com/vinayb7/">film diary</a>, and wander around{' '}
                            <a href="https://www.google.com/maps/@37.7749,-122.4194,12z">google maps</a>.
                        </p>
                        <Films />
                        <p>
                            feel free to reach out,
                            always looking for good convos!
                        </p>
                    </section>
                </div>
            </main>
            <footer>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={withBasePath('/images/bay-1600.avif')}
                    srcSet={variants('bay', [480, 640, 960, 1600, 2172])}
                    sizes="(max-width: 600px) and (max-height: 720px) min(84vw, 304px), (max-width: 600px) 84vw, (max-width: 800px) 90vw, (max-height: 750px) 608px, (max-width: 940px) 90vw, 840px"
                    alt="Painted view across San Francisco Bay toward the city and Bay Bridge"
                    decoding="async" fetchPriority="low" width={2172} height={288}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    className="om-signature"
                    src={withBasePath('/images/om-signature.svg')}
                    alt="Om"
                    width={112}
                    height={104}
                    loading="lazy"
                    decoding="async"
                />
            </footer>
        </>
    )
}
