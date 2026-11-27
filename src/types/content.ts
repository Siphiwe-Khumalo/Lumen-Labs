export type NavItem = {
  label: string
  href: string
}

export type MetaItem = {
  label: string
  value: string
}

/** One discipline inside an expertise cluster. */
export type ExpertiseDomain = {
  name: string
  description: string
}

export type ExpertiseCluster = {
  id: string
  number: string
  title: string
  summary: string
  image: string
  imageAlt: string
  domains: ExpertiseDomain[]
}

export type Solution = {
  number: string
  title: string
  description: string
  /** Layout hint for the bento composition. */
  variant?: 'text' | 'photo' | 'diagram'
  image?: string
  imageAlt?: string
}

export type CaseImage = {
  src: string
  alt: string
}

export type CaseField = {
  label: string
  value: string
  /** Spans the full width of the field grid (e.g. a client profile). */
  wide?: boolean
  /** Accent treatment, used for the outcome. */
  highlight?: boolean
}

export type CaseStudy = {
  id: string
  title: string
  category: string
  context: string
  fields: CaseField[]
  /** Heading for the tag list; defaults to "Technology". */
  tagsLabel?: string
  technology: string[]
  /** First image is shown by default; extra images appear as thumbnails. */
  images: CaseImage[]
  logo?: string
  logoAlt?: string
  imageNote?: string
  /** Only set while an image is a credited editorial stand-in. */
  imageSourceName?: string
  imageSourceUrl?: string
}

export type StackGroup = {
  number: string
  title: string
  items: string[]
}

export type ProtocolRow = {
  label: string
  value: string
}

export type ProcessStep = {
  number: string
  title: string
  summary: string
  detail: string
}

export type MindsetPrinciple = {
  title: string
  description: string
}

export type Principle = {
  number: string
  title: string
  description: string
}

export type EngagementOption = {
  title: string
  description: string
  action: string
  href: string
}

export type Client = {
  name: string
  note: string
  logo: string
}
