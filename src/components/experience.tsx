'use client'

import { CONFIG } from '@/config'
import { withBasePath } from '@/lib/paths'
import { useEffect, useState } from 'react'

const tabs = ['Work', 'Research', 'Projects']

export default function Experience() {
    const [selected, setSelected] = useState(0)

    useEffect(() => {
        function syncHash() {
            const index = tabs.findIndex(tab => '#' + tab.toLowerCase() === location.hash)
            setSelected(index < 0 ? 0 : index)
        }
        syncHash()
        window.addEventListener('hashchange', syncHash)
        return () => window.removeEventListener('hashchange', syncHash)
    }, [])

    function select(index: number) {
        setSelected(index)
        history.replaceState(history.state, '', '#' + tabs[index].toLowerCase())
    }

    return (
        <section id="experience" aria-label="Experience and projects">
            <div role="tablist" aria-label="Experience and projects">
                {tabs.map((tab, i) => (
                    <button
                        key={tab}
                        id={tab.toLowerCase()}
                        role="tab"
                        aria-controls={`panel-${tab}`}
                        aria-selected={selected === i}
                        tabIndex={selected === i ? 0 : -1}
                        onClick={() => select(i)}
                        onKeyDown={event => {
                            const next = {
                                ArrowLeft: (i + tabs.length - 1) % tabs.length,
                                ArrowRight: (i + 1) % tabs.length,
                                Home: 0,
                                End: tabs.length - 1,
                            }[event.key]
                            if (next === undefined) return
                            event.preventDefault()
                            select(next)
                            document.getElementById(tabs[next].toLowerCase())?.focus()
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="panels">
                <div id="panel-Work" role="tabpanel" aria-labelledby="work" aria-hidden={selected !== 0} tabIndex={selected === 0 ? 0 : -1}>
                    <ul>
                        {CONFIG.work.map(({ company, link, role, year, mark }) => (
                            <li key={company}>
                                <a href={link}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img className="brand-mark" src={withBasePath(mark)} alt="" width={15} height={15} />
                                    {company}
                                </a>
                                <time>{year}</time>
                                <p>{role}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div id="panel-Research" role="tabpanel" aria-labelledby="research" aria-hidden={selected !== 1} tabIndex={selected === 1 ? 0 : -1}>
                    <ul>
                        {CONFIG.research.map(({ lab, link, year, role }) => (
                            <li key={lab}>
                                <a href={link}>{lab}</a>
                                <time>{year}</time>
                                <p>{role}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div id="panel-Projects" role="tabpanel" aria-labelledby="projects" aria-hidden={selected !== 2} tabIndex={selected === 2 ? 0 : -1}>
                    <ul>
                        {CONFIG.projects.map(({ name, github, category, context, description }) => (
                            <li key={name} className={category}>
                                <a href={github}>{name}</a>
                                <span>{context}</span>
                                <p>{description}</p>
                            </li>
                        ))}
                        <li className="research">
                            <strong>Chart counterfactuals</strong>
                            <span>In progress</span>
                            <p>Can changing one table cell help pick better training examples for chart-reading models?</p>
                        </li>
                    </ul>
                    <p className="oss">
                        Open source ·{' '}
                        <a href="https://github.com/NVIDIA/NemoClaw/pulls?q=is%3Apr+author%3AVinayBhagavath+is%3Amerged">NemoClaw</a>
                        {' '}and{' '}
                        <a href="https://github.com/omnigent-ai/omnigent/pull/5364">Omnigent</a>
                    </p>
                </div>
            </div>
        </section>
    )
}
