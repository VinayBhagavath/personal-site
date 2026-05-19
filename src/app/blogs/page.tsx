import Contact from '@/components/contact'
import { Icons } from '@/components/icons'
import { ModeToggle } from '@/components/mode-toggle'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { CONFIG } from '@/config'
import Link from 'next/link'

export const metadata = {
    title: 'Blogs',
}

const Blogs = () => {
    return (
        <div>
            <div className='flex animate-slide-from-down-and-fade-1 items-start justify-between px-4'>
                <Breadcrumb className='mb-4'>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link
                                    href='/'
                                    className='text-muted-foreground transition-colors duration-300 hover:text-foreground'
                                >
                                    Home
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>Blogs</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <ModeToggle />
            </div>

            <div className='animate-slide-from-down-and-fade-2 px-4'>
                <ul className='space-y-3'>
                    {CONFIG.blogs.map((blog, idx) => (
                        <li key={idx} className='group'>
                            <div className='flex items-center gap-2'>
                                <Link
                                    href={blog.url}
                                    target='_blank'
                                    className='text-[15px] font-medium text-foreground/90 transition-colors duration-200 hover:text-foreground'
                                >
                                    {blog.title}
                                </Link>
                                <Link
                                    href={blog.url}
                                    target='_blank'
                                    className='text-muted-foreground opacity-60 transition-opacity duration-200 hover:text-foreground group-hover:opacity-100'
                                    aria-label='Read post'
                                >
                                    <Icons.arrowUpRight className='size-3.5' />
                                </Link>
                            </div>
                            <p className='text-sm text-muted-foreground/70'>
                                {blog.description}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
            <Contact />
        </div>
    )
}

export default Blogs
