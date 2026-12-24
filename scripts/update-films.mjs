// GitHub Pages serves the last complete snapshot, even if Letterboxd is down.
import { mkdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { SaxesParser } from 'saxes'
import sharp from 'sharp'

const profile = 'https://letterboxd.com/vinayb7/'
const limit = 6

function recentFilms(xml) {
    const items = []
    const parser = new SaxesParser()
    let item, field
    parser.on('opentag', ({ name }) => {
        field = name
        if (name === 'item') item = Object.create(null)
    })
    function append(value) {
        if (item && field) item[field] = (item[field] || '') + value
    }
    parser.on('text', append)
    parser.on('cdata', append)
    parser.on('closetag', ({ name }) => {
        field = null
        if (name !== 'item') return
        const poster = item.description?.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1]
        const title = item['letterboxd:filmTitle']
        const watched = item['letterboxd:watchedDate']
        if (title && watched && item.link?.startsWith(profile + 'film/') &&
            poster && /^https:\/\/[a-z0-9-]+\.ltrbxd\.com\//i.test(poster)) {
            items.push({
                title, watched, url: item.link,
                rating: Number(item['letterboxd:memberRating']) || null,
                poster: poster.replaceAll('&amp;', '&'),
            })
        }
        item = null
    })
    parser.write(xml).close()
    return items.sort((a, b) => b.watched.localeCompare(a.watched)).slice(0, limit)
}

async function download(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(12000), redirect: 'error' })
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
    return response
}

try {
    const films = recentFilms(await (await download(profile + 'rss/')).text())
    if (!films.length) throw new Error('No diary entries with posters')
    const posters = await Promise.all(films.map(async ({ poster }) => {
        const bytes = await (await download(poster)).arrayBuffer()
        return sharp(Buffer.from(bytes)).resize(150, 225).webp({ quality: 74 }).toBuffer()
    }))
    const paths = posters.map(bytes => {
        const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16)
        return `images/films/${hash}.webp`
    })
    await mkdir('public/images/films', { recursive: true })
    const snapshot = films.map(({ poster, ...entry }, i) => ({ ...entry, image: '/' + paths[i] }))
    await Promise.all(paths.map((path, i) => writeFile('public/' + path, posters[i])))
    await writeFile('src/films.json', JSON.stringify(snapshot, null, 4) + '\n')
    console.log('Refreshed', films.length, 'films. Latest watch:', films[0].watched)
} catch (error) {
    console.warn('Keeping existing Letterboxd snapshot:', error.message)
    process.exitCode = 1
}
