// An original cut-paper study of Rosewood Sand Hill's ranch roofs and gardens.
import sharp from 'sharp'

let seed = 48
function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
}

const shapes = []
function path(d, fill, extra = '') {
    shapes.push(`<path d="${d}" fill="${fill}" ${extra}/>`)
}

path('M0 0H600V840H0Z', '#85b5cf')
for (let i = 0; i < 80; i++) {
    const x = random() * 750 - 80
    const y = random() * 465
    const length = 15 + random() * 165
    path(`M${x} ${y}l${length} ${-length * .25}q${-length * .47} ${length * .16} ${-length} ${length * .25}Z`,
        i % 3 ? '#d4e8ed' : '#649bb9', 'opacity=".33"')
}
path('M-8 172C27 158 42 173 59 147C79 123 112 128 133 147C160 109 200 108 226 141C250 136 271 147 267 170C305 158 323 177 308 197C267 219 197 215 157 230C108 252 63 242 -8 269Z', '#fbf1dc')
path('M316 123C332 99 359 94 391 96C387 66 417 38 449 34C470 8 516 1 542 21C565 -1 595 -10 608 2V116C557 116 511 137 470 126C420 156 356 151 316 133Z', '#fff5e0')
path('M0 396Q54 352 90 354Q132 369 172 333Q218 305 271 352Q290 358 324 331Q391 281 465 325Q527 303 600 275V565H0Z', '#648c89')
path('M0 427Q81 382 131 401Q184 419 236 387Q318 343 388 385Q461 410 526 355Q563 334 600 339V590H0Z', '#789667')
path('M0 469Q59 430 126 438Q196 445 250 411Q329 393 377 418Q473 456 600 384V674H0Z', '#a2aa62')

// The garden wing, with low tiled roofs, warm stucco and deep green doors.
path('M26 474L205 466L237 507L22 520Z', '#ae4d39')
path('M30 511L209 502V612L30 618Z', '#f5dca7')
path('M359 464L561 436L606 480L374 508Z', '#c2573f')
path('M375 497L600 470V606L375 626Z', '#f9dfaa')
path('M151 493L277 403L414 462L445 505L270 509L146 534Z', '#ac4835')
path('M151 493L277 403L269 506L146 534Z', '#db7854')
path('M154 527L273 479L444 502V628L154 651Z', '#f9e5b8')
path('M273 479L444 502V628L274 638Z', '#d9ba8b')
path('M148 524L273 471L452 499L449 506L273 481L149 533Z', '#693f36')
for (let i = 0; i < 8; i++) {
    const y = i * 3.9
    path(`M${155 + i * 5} ${502 - i * 7}l${68 - i * 6} ${-28 + i}m${199 - i * 17} ${19 + y / 2}l62 -5`,
        'none', 'stroke="#f2a579" stroke-width="1.8" opacity=".76"')
}
for (const [x,y,w,h] of [[52,539,25,48],[88,536,25,48],[124,532,22,48],[179,550,32,56],
    [225,525,37,100],[290,516,44,105],[352,525,37,86],[405,531,25,80],[468,514,30,72],[519,507,28,67],[565,501,24,66]]) {
    path(`M${x} ${y+h}v${-h+13}q${w/2} -26 ${w} 0v${h-13}Z`, '#344e50')
    path(`M${x+w*.48} ${y+4}v${h-4}m${-w*.48} ${-h*.45}h${w}`, 'none', 'stroke="#c99971" stroke-width="2.5"')
}
path('M0 647Q145 635 273 628Q413 593 600 608V840H0Z', '#506f40')
path('M192 840Q305 730 302 638L345 631Q349 717 450 840Z', '#dfbb8b')
path('M223 840Q312 733 315 658L326 656Q335 750 378 840Z', '#f0d5a7')

function shrub(x, y, w, h, color) {
    path(`M${x-w} ${y}q${-w*.17} ${-h*.61} ${w*.46} ${-h*.67}q${w*.37} ${-h*.65} ${w*.92} ${-h*.27}q${w*.62} ${-h*.07} ${w*.61} ${h*.48}q${w*.31} ${h*.28} ${-w*.1} ${h*.47}Z`, color)
    path(`M${x} ${y}l${-w*.43} ${-h*.51}m${w*.43} ${h*.51}l${w*.15} ${-h*.63}m${-w*.15} ${h*.63}l${w*.51} ${-h*.36}`,
        'none', 'stroke="#203e30" opacity=".38" stroke-width="2"')
}

for (const [x,y,w,h] of [[44,566,15,156],[71,579,14,169],[541,567,14,175],[566,574,17,196]]) {
    path(`M${x} ${y-h}Q${x-w*1.7} ${y-h*.58} ${x-w} ${y}H${x+w}Q${x+w*1.5} ${y-h*.43} ${x} ${y-h}Z`, '#365d49')
    path(`M${x} ${y+4}q${-w*.3} ${-h*.5} 0 ${-h*.82}`, 'none', 'stroke="#779459" opacity=".7" stroke-width="3"')
}

const colors = ['#ee967d','#b9524b','#eccc66','#b4b868','#748c4e','#345c43']
for (let row = 0; row < 3; row++) {
    for (let x = -16; x < 629; x += 35 + random() * 15) {
        if (x > 257 - row * 25 && x < 362 + row * 35) continue
        shrub(x, 668 + row * 67 + random() * 32, 24 + random() * 29,
            24 + row * 10 + random() * 22, colors[Math.floor(random() * colors.length)])
    }
}
for (let i = 0; i < 300; i++) {
    const x = random() * 600
    const y = 708 + random() * 132
    if (x > 240 && x < 413) continue
    const h = 4 + random() * 25
    path(`M${x} ${y}q-2 ${-h*.61} ${random()*18-9} ${-h}l3 1Z`, i % 3 ? '#d9b557' : '#e89178')
}

for (let i = 0; i < 22000; i++) {
    const x = (random() * 600).toFixed(1)
    const y = (random() * 840).toFixed(1)
    path(`M${x} ${y}h${(.28 + random() ** 2 * 2.6).toFixed(1)}v.6h-2Z`,
        i % 2 ? '#fff7db' : '#393c4b', 'opacity=".15"')
}

const drawing = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="840" height="1176" viewBox="0 0 600 840">${shapes.join('')}</svg>`)
for (const width of [240, 440, 840]) {
    await sharp(drawing).resize(width).avif({ quality: 50, effort: 5 })
        .toFile(`public/images/sand-hill-${width}.avif`)
}
