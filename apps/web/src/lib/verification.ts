export interface MetaTag {
  readonly name: string
  readonly content: string
}

export function verificationTags(): MetaTag[] {
  const tags: MetaTag[] = []
  const google = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION
  const bing = import.meta.env.VITE_BING_SITE_VERIFICATION

  if (google !== undefined && google !== '') {
    tags.push({ name: 'google-site-verification', content: google })
  }

  if (bing !== undefined && bing !== '') {
    tags.push({ name: 'msvalidate.01', content: bing })
  }

  return tags
}
