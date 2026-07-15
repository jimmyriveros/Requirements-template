import { Languages } from 'lucide-react'
import { useI18n } from '@/i18n/I18nContext'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggle } = useI18n()
  return (
    <button
      onClick={toggle}
      title={lang === 'en' ? 'Cambiar a español' : 'Switch to English'}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <Languages className="h-4.5 w-4.5" />
      <span className="tabular-nums">{lang === 'en' ? 'EN' : 'ES'}</span>
    </button>
  )
}
