// Render a North Beach color study at build-independent, retina resolution.
import sharp from 'sharp'

let seed = 91
function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
}

const marks = []
function shape(points, color) {
    marks.push(`<polygon points="${points}" fill="${color}"/>`)
}

function building({ x, y, width, height, front, side, roof, glass, columns, rows }) {
    const depth = Math.min(width * .28, 24)
    const base = y + height
    shape(`${x},${y} ${x + width},${y - 4} ${x + width},${base} ${x},${base + 5}`, front)
    shape(`${x + width},${y - 4} ${x + width + depth},${y - 14} ${x + width + depth},${base - 10} ${x + width},${base}`, side)
    shape(`${x},${y} ${x + depth},${y - 11} ${x + width + depth},${y - 14} ${x + width},${y - 4}`, roof)
    const dx = width / columns
    const dy = Math.min(22, (height - 10) / rows)
    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const left = x + dx * (column + .23)
            const top = y + 8 + row * dy - column * .7 + random() * 1.4
            const w = dx * (.44 + random() * .13)
            shape(`${left},${top} ${left + w},${top - 1} ${left + w - .6},${top + dy * .55} ${left + .5},${top + dy * .58}`,
                random() < .18 ? roof : glass)
        }
    }
}

shape('0,0 600,0 600,900 0,900', '#a7c8dc')
shape('0,96 116,88 174,97 230,85 310,96 368,90 460,99 600,80 600,124 479,131 423,121 340,133 252,122 112,132 0,120', '#bad4e1')
shape('0,211 79,210 165,201 239,212 352,195 500,203 600,185 600,227 445,238 313,225 126,241 0,235', '#c5d9e2')
shape('0,447 67,406 137,405 183,376 234,398 293,372 370,402 436,370 512,390 600,354 600,900 0,900', '#7f9299')

const palettes = [
    ['#ebd4a4', '#a79274', '#f2e4c9', '#454e68'],
    ['#8aaab5', '#637e91', '#b0c5c9', '#365774'],
    ['#bd6d5a', '#894e50', '#db9680', '#633c47'],
    ['#d3d2bb', '#909486', '#e8dfcf', '#465e63'],
    ['#b7bb92', '#717e69', '#d7d4aa', '#4a6257'],
]
for (let x = -15; x < 600; x += 40) {
    const [front, side, roof, glass] = palettes[Math.floor(random() * palettes.length)]
    const y = 375 + random() * 115
    building({ x, y, width: 32 + random() * 15, height: 246, front, side, roof, glass, columns: 4, rows: 13 })
}

// Transamerica Pyramid and the lit facade on its western side.
shape('263,569 316,203 367,564', '#ded8c6')
shape('316,203 367,564 344,560', '#7796a3')
shape('270,561 316,226 328,561', '#f0dfad')
for (let row = 0; row < 31; row++) {
    const y = 292 + row * 8.6
    const spread = (y - 203) * .13
    shape(`${316 - spread},${y} ${316 + spread * .56},${y - 1} ${316 + spread * .57},${y + 1} ${316 - spread - .4},${y + 2}`, '#9a8a78')
}

for (const [x, y, width, height, palette, columns, rows] of [
    [-18, 544, 112, 256, 1, 7, 14], [93, 510, 72, 273, 3, 5, 13],
    [172, 562, 78, 187, 0, 5, 9], [262, 570, 107, 167, 4, 6, 8],
    [383, 493, 90, 232, 2, 6, 12], [487, 546, 107, 199, 3, 7, 10],
    [-12, 708, 151, 192, 0, 7, 8], [141, 753, 100, 165, 2, 5, 7],
    [431, 714, 115, 200, 1, 6, 9], [542, 666, 82, 246, 0, 5, 13],
]) {
    const [front, side, roof, glass] = palettes[palette]
    building({ x, y, width, height, front, side, roof, glass, columns, rows })
}

shape('238,900 304,746 355,715 301,900', '#b1a89d')
shape('301,900 355,715 446,900', '#d7bc9a')
shape('325,822 344,784 349,780 337,823', '#f3ddae')
shape('276,900 308,824 314,821 288,900', '#efe1c6')

// Sparse dry-brush flecks at different scales.
for (let i = 0; i < 26000; i++) {
    const x = (random() * 600).toFixed(1)
    const y = (random() * 900).toFixed(1)
    const width = (.45 + random() ** 3 * 7).toFixed(1)
    const height = (.25 + random() * 1.1).toFixed(1)
    marks.push(`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${random() < .55 ? '#fff0ce' : '#374d6a'}" opacity=".13"/>`)
}

const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 600 900">${marks.join('')}</svg>`
await sharp(Buffer.from(artwork)).avif({ quality: 53, effort: 6 }).toFile('public/images/north-beach.avif')
