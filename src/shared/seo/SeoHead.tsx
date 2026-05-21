import { Helmet } from 'react-helmet-async'

import { env } from '@/shared/config/env'

type SeoHeadProps = {
  title: string
  description: string
  pathname?: string
  image?: string
  type?: 'website' | 'article'
  structuredData?: Record<string, unknown>
}

export function SeoHead({
  title,
  description,
  pathname = '/',
  image,
  type = 'website',
  structuredData,
}: SeoHeadProps) {
  const canonicalUrl = new URL(pathname, env.siteUrl).toString()
  const shareImage = image || `${env.siteUrl}/og-cover.svg`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={shareImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={shareImage} />

      {structuredData ? (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      ) : null}
    </Helmet>
  )
}
