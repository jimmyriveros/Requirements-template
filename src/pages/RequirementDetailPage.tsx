import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Trash2,
  Sparkles,
  FileText,
  MonitorSmartphone,
  FileArchive,
  FileType,
  Paperclip,
} from 'lucide-react'
import { useRequirement, useDeleteRequirement } from '@/features/requirements/hooks'
import { getSignedFileUrl } from '@/features/requirements/api'
import { QUESTION_CATEGORIES, type BaseQuestion } from '@/features/requirements/questions'
import { STATUS_VARIANT, type FileKind, type RequirementFile } from '@/lib/types'
import { useI18n } from '@/i18n/I18nContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { FullPageSpinner } from '@/components/ui/Spinner'
import { formatDateTime, formatBytes } from '@/lib/utils'

export function RequirementDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t, lang } = useI18n()
  const { data, isLoading, isError } = useRequirement(id)
  const del = useDeleteRequirement()

  if (isLoading)
    return <FullPageSpinner label={t('common.loadingRequirement')} />
  if (isError || !data)
    return (
      <div className="py-10 text-center text-sm text-muted-foreground">
        {t('detail.notFound')}{' '}
        <Link to="/" className="text-primary hover:underline">
          {t('form.back')}
        </Link>
      </div>
    )

  const answeredCategories = QUESTION_CATEGORIES.map((cat) => ({
    ...cat,
    answered: cat.questions.filter((q) => data.base_answers[q.id]),
  })).filter((cat) => cat.answered.length > 0)

  async function handleDelete() {
    if (!id) return
    if (!window.confirm(t('detail.confirmDelete'))) return
    await del.mutateAsync(id)
    navigate('/', { replace: true })
  }

  function answerText(q: BaseQuestion): string {
    const val = data!.base_answers[q.id]
    if (q.type === 'select') {
      const key = `questions.${q.id}.options.${val}`
      const localized = t(key)
      return localized === key ? val : localized // fallback a datos previos
    }
    return val
  }

  return (
    <div className="pb-8">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('detail.back')}
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              {data.title}
            </h1>
            <Badge variant={STATUS_VARIANT[data.status]}>
              {t(`status.${data.status}`)}
            </Badge>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('detail.createdOn', {
              date: formatDateTime(data.created_at, lang),
            })}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          loading={del.isPending}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
          {t('detail.delete')}
        </Button>
      </div>

      {/* Aviso Fase 2 */}
      <Card className="mb-5 border-primary/25 bg-accent/40">
        <CardContent className="flex items-start gap-3 p-4">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-foreground">
            <span className="font-medium">{t('detail.phase2Label')}</span>{' '}
            {t('detail.phase2Body')}
          </p>
        </CardContent>
      </Card>

      {/* Descripción */}
      <Card className="mb-5">
        <CardHeader>
          <CardTitle>{t('detail.description')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
            {data.description || (
              <span className="text-muted-foreground">
                {t('detail.noDescription')}
              </span>
            )}
          </p>
        </CardContent>
      </Card>

      {/* Archivos */}
      <Card className="mb-5">
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <Paperclip className="h-4.5 w-4.5 text-muted-foreground" />
          <CardTitle>
            {t('detail.files')}{' '}
            <span className="font-normal text-muted-foreground">
              ({data.files.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.files.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t('detail.noFiles')}
            </p>
          ) : (
            <ul className="space-y-2">
              {groupFiles(data.files).map((entry) =>
                entry.type === 'folder' ? (
                  <FolderRow
                    key={`folder:${entry.name}`}
                    name={entry.name}
                    files={entry.files}
                  />
                ) : (
                  <FileRow key={entry.file.id} file={entry.file} />
                ),
              )}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Respuestas base */}
      {answeredCategories.length > 0 ? (
        <div className="space-y-5">
          <h2 className="text-lg font-semibold tracking-tight">
            {t('detail.baseAnswers')}
          </h2>
          {answeredCategories.map((cat) => (
            <Card key={cat.id}>
              <CardHeader>
                <CardTitle className="text-base">
                  {t(`categories.${cat.id}.title`)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cat.answered.map((q) => (
                  <div key={q.id}>
                    <p className="text-sm font-medium">
                      {t(`questions.${q.id}.label`)}
                    </p>
                    <p className="mt-0.5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                      {answerText(q)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{t('detail.noAnswers')}</p>
      )}
    </div>
  )
}

// ---- Agrupación y filas de archivos ----

type FileEntry =
  | { type: 'folder'; name: string; files: RequirementFile[] }
  | { type: 'single'; file: RequirementFile }

function groupFiles(files: RequirementFile[]): FileEntry[] {
  const folders = new Map<string, RequirementFile[]>()
  const singles: RequirementFile[] = []
  for (const f of files) {
    if (f.kind === 'mockup' && f.relative_path) {
      const top = f.relative_path.split('/')[0]
      const arr = folders.get(top) ?? []
      arr.push(f)
      folders.set(top, arr)
    } else {
      singles.push(f)
    }
  }
  return [
    ...[...folders.entries()].map(
      ([name, fs]) => ({ type: 'folder', name, files: fs }) as FileEntry,
    ),
    ...singles.map((file) => ({ type: 'single', file }) as FileEntry),
  ]
}

function kindIcon(kind: FileKind) {
  switch (kind) {
    case 'mockup':
      return MonitorSmartphone
    case 'zip':
      return FileArchive
    case 'pdf':
      return FileType
    default:
      return FileText
  }
}

function FileRow({ file }: { file: RequirementFile }) {
  const { t } = useI18n()
  const [busy, setBusy] = useState<'open' | 'download' | null>(null)
  const Icon = kindIcon(file.kind)

  async function open() {
    setBusy('open')
    try {
      const url = await getSignedFileUrl(file.storage_path)
      window.open(url, '_blank', 'noopener')
    } finally {
      setBusy(null)
    }
  }

  async function download() {
    setBusy('download')
    try {
      const url = await getSignedFileUrl(file.storage_path)
      const a = document.createElement('a')
      a.href = url
      a.download = file.name
      a.click()
    } finally {
      setBusy(null)
    }
  }

  return (
    <li className="flex items-center gap-3 rounded-md border border-border bg-card p-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
      </div>
      <Button variant="ghost" size="sm" onClick={open} loading={busy === 'open'}>
        <ExternalLink className="h-4 w-4" />
        {t('detail.open')}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={download}
        loading={busy === 'download'}
        title={t('detail.download')}
      >
        {busy !== 'download' && <Download className="h-4 w-4" />}
      </Button>
    </li>
  )
}

function FolderRow({ name, files }: { name: string; files: RequirementFile[] }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const totalSize = files.reduce((s, f) => s + f.size, 0)
  const index = files.find((f) => /index\.html?$/i.test(f.relative_path ?? ''))

  return (
    <li className="rounded-md border border-border bg-card">
      <div className="flex items-center gap-3 p-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <MonitorSmartphone className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{name}/</p>
          <p className="text-xs text-muted-foreground">
            {t('detail.mockupMeta', {
              count: files.length,
              size: formatBytes(totalSize),
            })}
          </p>
        </div>
        {index && <OpenMockupButton file={index} />}
        <Button variant="ghost" size="sm" onClick={() => setOpen((o) => !o)}>
          {open ? t('detail.hideFiles') : t('detail.showFiles')}
        </Button>
      </div>
      {open && (
        <ul className="border-t border-border p-2">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between gap-2 rounded px-2 py-1.5 text-xs"
            >
              <span className="truncate text-muted-foreground">
                {f.relative_path}
              </span>
              <span className="shrink-0 text-muted-foreground">
                {formatBytes(f.size)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

function OpenMockupButton({ file }: { file: RequirementFile }) {
  const { t } = useI18n()
  const [busy, setBusy] = useState(false)
  async function open() {
    setBusy(true)
    try {
      const url = await getSignedFileUrl(file.storage_path)
      window.open(url, '_blank', 'noopener')
    } finally {
      setBusy(false)
    }
  }
  return (
    <Button variant="outline" size="sm" onClick={open} loading={busy}>
      <ExternalLink className="h-4 w-4" />
      {t('detail.openMockup')}
    </Button>
  )
}
