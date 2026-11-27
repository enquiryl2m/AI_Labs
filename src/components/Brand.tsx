import type { ReactNode } from 'react'

export function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="AI Labs home">
      <img className="brand-image" src="/assets/ai-labs-logo-primary.png" alt="AI Labs" />
    </a>
  )
}

export function ReversedBrandMark() {
  return (
    <a className="brand brand-reversed" href="#home" aria-label="AI Labs home">
      <img className="brand-image" src="/assets/ai-labs-logo-reversed.png" alt="AI Labs" />
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}
