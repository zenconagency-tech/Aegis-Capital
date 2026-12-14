import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { investmentClasses } from '../data/investments'

const siteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined) ||
  'https://aegis-capital.zencon-agency.workers.dev'

const defaultDescription =
  'Aegis Capital offers personal banking, business banking, lending, and wealth guidance built for long-term confidence.'

type Meta = { title: string; description: string }

const home: Meta = {
  title: 'Aegis Capital — Banking for what lasts',
  description: defaultDescription,
}

const routeMeta: Record<string, Meta> = {
  '/': home,
  '/personal': {
    title: 'Personal Banking | Aegis Capital',
    description: 'Everyday banking with chequing, savings, and cards designed for steady financial progress.',
  },
  '/business': {
    title: 'Business Banking | Aegis Capital',
    description: 'Business banking, treasury, and lending built for owners and growing teams.',
  },
  '/loans': {
    title: 'Loans & Credit | Aegis Capital',
    description: 'Mortgages, personal, and business lending with clear terms and human guidance.',
  },
  '/investments': {
    title: 'Investments | Aegis Capital',
    description: 'Markets in one clear view — equities, funds, bonds, crypto, and more.',
  },
  '/wealth': {
    title: 'Wealth & Retirement | Aegis Capital',
    description: 'Wealth and retirement planning grounded in long-term, disciplined guidance.',
  },
  '/currencies': {
    title: 'Currencies | Aegis Capital',
    description: 'Live currency and FX views with multi-currency account display.',
  },
  '/about': {
    title: 'About | Aegis Capital',
    description: 'Who Aegis Capital is, and what banking for generations means to us.',
  },
  '/contact': {
    title: 'Contact | Aegis Capital',
    description: 'Talk to the Aegis Capital team about accounts, lending, and financial guidance.',
  },
  '/login': {
    title: 'Sign in | Aegis Capital',
    description: 'Sign in to your Aegis Capital account.',
  },
  '/dashboard': {
    title: 'Dashboard | Aegis Capital',
    description: 'A member dashboard with balances, holdings, and activity.',
  },
  '/privacy': {
    title: 'Privacy Policy | Aegis Capital',
    description: 'How Aegis Capital handles and protects your information.',
  },
  '/terms': {
    title: 'Terms of Use | Aegis Capital',
    description: 'The terms that govern use of the Aegis Capital website.',
  },
  '/accessibility': {
    title: 'Accessibility | Aegis Capital',
    description: 'Our commitment to an accessible experience for every visitor.',
  },
  '/disclosures': {
    title: 'Disclosures | Aegis Capital',
    description: 'Important disclosures about rates, products, and the limits of information shown.',
  },
  '/admin': {
    title: 'Admin | Aegis Capital',
    description: 'Manage Aegis Capital site content, rates, products, and members.',
  },
  '/admin/login': {
    title: 'Admin sign in | Aegis Capital',
    description: 'Sign in to the Aegis Capital admin area.',
  },
}

function resolveMeta(pathname: string): Meta {
  const direct = routeMeta[pathname]
  if (direct) return direct

  const match = pathname.match(/^\/investments\/([^/]+)\/?$/)
  if (match) {
    const assetClass = investmentClasses.find((item) => item.slug === match[1])
    if (assetClass) {
      return {
        title: `${assetClass.title} | Aegis Capital`,
        description: assetClass.description,
      }
    }
  }

  return home
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = resolveMeta(pathname)
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', `${siteUrl}${pathname}`)
    setCanonical(`${siteUrl}${pathname}`)
  }, [pathname])

  return null
}
