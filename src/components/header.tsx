import { AvatarPreview } from '@/components/avatar-preview'
import { ModeToggle } from '@/components/mode-toggle'
import SocialLinks from '@/components/social-links'
import { CONFIG } from '@/config'

const Header = () => {
    return (
        <header className='flex w-full animate-slide-from-down-and-fade-1 items-start justify-between gap-4 px-4'>
            <div className='flex min-w-0 flex-1 items-center gap-3 sm:gap-4'>
                <div className='min-w-0 flex-1'>
                    <div className='space-y-1'>
                        <h1 className='text-3xl font-bold tracking-tight'>
                            <span className='text-shimmer-cognition w-fit cursor-default'>
                                {CONFIG.name}
                            </span>
                        </h1>
                        {CONFIG.title && (
                            <p className='text-sm text-muted-foreground'>
                                {CONFIG.title}
                            </p>
                        )}
                        <p className='text-sm text-muted-foreground/80'>
                            {CONFIG.location}
                        </p>
                    </div>
                    <div className='pt-3'>
                        <SocialLinks />
                    </div>
                </div>
                <AvatarPreview
                    width={112}
                    height={112}
                    className='size-24 shrink-0 sm:size-28'
                />
            </div>
            <ModeToggle />
        </header>
    )
}

export default Header
