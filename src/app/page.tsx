import Bicycle from '@/components/bicycle'
import Experience from '@/components/experience'
import Films from '@/components/films'
import Header from '@/components/header'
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
                        src={withBasePath('/images/portrait-820.avif')}
                        srcSet={variants('portrait', [240, 520, 820, 1080])}
                        sizes="(max-width: 800px) 110px, 410px"
                        alt="Vinayak Bhagavath on Sand Hill Road"
                        width={820} height={1144} fetchPriority="high"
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
                    <details>
                        <summary>two favorite views</summary>
                        <div className="maps">
                            <a href="https://www.google.com/maps/@37.778,-122.397,15z/data=!3m1!1e3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={withBasePath('/images/soma.avif')} loading="lazy" alt="" width="500" height="500" />
                                SoMa, San Francisco
                            </a>
                            <a href="https://www.google.com/maps/@1.293,103.83,15z/data=!3m1!1e3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={withBasePath('/images/river-valley.avif')} loading="lazy" alt="" width="500" height="500" />
                                River Valley, Singapore
                            </a>
                        </div>
                    </details>
                    <Films />
                    <p>
                        feel free to reach out,
                        always looking for good convos!
                    </p>
                </section>
            </main>
            <footer>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={withBasePath('/images/bay-1600.avif')}
                    srcSet={variants('bay', [960, 1600, 2172])}
                    sizes="(max-width: 940px) 90vw, 840px"
                    alt="Painted view across San Francisco Bay toward the city and Bay Bridge"
                    decoding="async" fetchPriority="low" width={2172} height={288}
                />
            </footer>
        </>
    )
}
