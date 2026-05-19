/** Cognition-style grid lines and accent ticks (https://cognition.ai/blog) */

const TICKS = [
    { left: '11%', top: '6%', height: 10 },
    { left: '73%', top: '14%', height: 14 },
    { left: '28%', top: '31%', height: 8 },
    { left: '91%', top: '38%', height: 12 },
    { left: '52%', top: '52%', height: 9 },
    { left: '18%', top: '67%', height: 11 },
    { left: '84%', top: '74%', height: 13 },
    { left: '41%', top: '19%', height: 7 },
] as const

export function SiteDecor() {
    return (
        <div className='site-decor' aria-hidden>
            <div className='site-decor__mesh' />
            <div className='site-decor__column' />
            {TICKS.map((tick, i) => (
                <span
                    key={i}
                    className='site-decor__tick'
                    style={{
                        left: tick.left,
                        top: tick.top,
                        height: tick.height,
                    }}
                />
            ))}
            <div className='site-decor__fade' />
        </div>
    )
}
