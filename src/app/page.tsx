import Image from 'next/image'
import Bicycle from '@/components/bicycle'
import Experience from '@/components/experience'
import Films from '@/components/films'
import Header from '@/components/header'
import { withBasePath } from '@/lib/paths'

export default function Home() {
    return (
        <>
            <main className="homepage">
                <Header />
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
                </section>
                <aside>
                    <div className="portrait">
                        <Image
                            src={withBasePath('/images/vinayak.avif')}
                            alt="Vinayak Bhagavath on Sand Hill Road"
                            width={960} height={720} priority
                        />
                    </div>
                    <Films />
                </aside>
            </main>
            <footer>
                <a href="https://www.mitchelljohnson.com/" title="Painting by Mitchell Johnson">
                    <Image
                        src={withBasePath('/images/skyline.avif')}
                        alt="San Francisco skyline, painted by Mitchell Johnson"
                        width={960} height={724}
                    />
                </a>
            </footer>
        </>
    )
}
