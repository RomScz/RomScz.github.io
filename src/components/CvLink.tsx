import { useLocale } from '../content'
import { CV } from '../content/site'

export function CvLink({ className = 'button' }: { className?: string }) {
  const { locale, content } = useLocale()

  return (
    <a className={className} href={CV[locale]} download>
      <span>{content.cv.label}</span>
      <small>{content.cv.note}</small>
    </a>
  )
}
