/** @type {import('next').NextConfig} */

// Set BASE_PATH=/your-repo-name for project sites (e.g. /personal-site).
// Leave empty for username.github.io repos.
const basePath = process.env.BASE_PATH || ''

const nextConfig = {
    output: 'export',
    basePath,
    assetPrefix: basePath ? `${basePath}/` : undefined,
    trailingSlash: true,
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'avatars.githubusercontent.com',
            },
        ],
    },
}

export default nextConfig
