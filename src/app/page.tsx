import Experience from '@/components/experience'
import Header from '@/components/header'
import { CONFIG } from '@/config'

export default function Home() {
    return (
        <div className='flex flex-col gap-8'>
            <Header />

            <section className='animate-slide-from-down-and-fade-2 space-y-2 px-4'>
                <h2 className='section-label text-xs font-medium uppercase tracking-wider'>
                    About
                </h2>
                <p className='text-[15px] leading-relaxed text-muted-foreground/80'>
                    {CONFIG.description}
                </p>
            </section>

            <Experience />
        </div>
    )
}
