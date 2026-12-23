import Bicycle from '@/components/bicycle'
import Experience from '@/components/experience'
import Header from '@/components/header'
import Postcards from '@/components/postcards'

export default function Home() {
    return (
        <main className="homepage">
            <Header />
            <Postcards />
            <Experience />
            <section id="elsewhere">
                <div className="pastimes">
                    <h2>Elsewhere</h2>
                    <Bicycle />
                </div>
                <p>
                    I like cycling, hiking, and keeping a{' '}
                    <a href="https://letterboxd.com/vinayb7/">film diary</a>.
                    {' '}I also made a{' '}
                    <a href="https://github.com/VinayBhagavath/shared-letterboxd">shared watchlist</a>{' '}
                    for friends.
                </p>
            </section>
        </main>
    )
}
