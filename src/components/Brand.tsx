import { ClipboardList } from 'lucide-react'
import { useI18n } from '@/i18n/I18nContext'
import { cn } from '@/lib/utils'

export function Brand({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  const { t } = useI18n()
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <ClipboardList className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight">
            {t('appName')}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {t('tagline')}
          </span>
        </span>
      )}
    </div>
  )
}
