import { Link } from 'react-router-dom'
import { FileText, Plus, FolderOpen, AlertCircle, ArrowRight } from 'lucide-react'
import { useRequirements } from '@/features/requirements/hooks'
import { STATUS_VARIANT } from '@/lib/types'
import { useI18n } from '@/i18n/I18nContext'
import { buttonStyles } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { FullPageSpinner } from '@/components/ui/Spinner'
import { formatDate, truncate } from '@/lib/utils'

export function RequirementsListPage() {
  const { t, lang } = useI18n()
  const { data, isLoading, isError, error } = useRequirements()

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {t('list.title')}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('list.subtitle')}
          </p>
        </div>
        <Link to="/new" className={buttonStyles({ className: 'shrink-0' })}>
          <Plus className="h-4 w-4" />
          {t('list.addNew')}
        </Link>
      </div>

      {isLoading && (
        <FullPageSpinner label={t('common.loadingRequirements')} />
      )}

      {isError && (
        <Card className="flex items-center gap-3 border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">{t('list.loadError')}</p>
            <p className="text-destructive/80">
              {error instanceof Error ? error.message : t('list.unknownError')}
            </p>
          </div>
        </Card>
      )}

      {data && data.length === 0 && <EmptyState />}

      {data && data.length > 0 && (
        <div className="grid gap-3">
          {data.map((req) => (
            <Link key={req.id} to={`/r/${req.id}`} className="group block">
              <Card className="flex items-start gap-4 p-5 transition-colors group-hover:border-primary/40 group-hover:bg-accent/30">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold">{req.title}</h3>
                    <Badge variant={STATUS_VARIANT[req.status]}>
                      {t(`status.${req.status}`)}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {req.description
                      ? truncate(req.description, 150)
                      : t('list.noDescription')}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t('list.createdOn', {
                      date: formatDate(req.created_at, lang),
                    })}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState() {
  const { t } = useI18n()
  return (
    <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <FolderOpen className="h-7 w-7" />
      </span>
      <h2 className="text-lg font-semibold">{t('list.emptyTitle')}</h2>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
        {t('list.emptyBody')}
      </p>
      <Link to="/new" className={buttonStyles({ className: 'mt-6' })}>
        <Plus className="h-4 w-4" />
        {t('list.emptyCta')}
      </Link>
    </Card>
  )
}
