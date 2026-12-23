import Image from 'next/image'
import films from '@/films.json'
import { withBasePath } from '@/lib/paths'

export default function Films() {
    return (
        <section className="films" aria-label="Recent films">
            <h2>
                <a href="https://letterboxd.com/vinayb7/films/diary/">
                    Recently watched
                </a>
            </h2>
            <div className="posters">
                {films.map(({ url, image, title, rating, watched }) => (
                    <a href={url} key={url} aria-label={`${title}, watched ${watched}${rating ? ', rated ' + rating + ' out of 5' : ''}`}>
                        <Image src={withBasePath(image)} alt="" width={180} height={270} />
                        <span>{title}{rating ? ` · ${rating} ★` : ''}</span>
                    </a>
                ))}
            </div>
        </section>
    )
}
