import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Target,
  Users,
  Crop,
  GitBranch,
  Database,
  Workflow,
  ShieldCheck,
  ClipboardCheck,
  ListTodo,
  Paperclip,
  Save,
  Send,
  AlertCircle,
  type LucideIcon,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Label } from '@/components/ui/Label'
import { QUESTION_CATEGORIES, ALL_QUESTIONS } from '@/features/requirements/questions'
import { QuestionField } from '@/features/requirements/QuestionField'
import { FilePicker } from '@/features/requirements/FilePicker'
import { useCreateRequirement } from '@/features/requirements/hooks'
import type { UploadItem } from '@/features/requirements/api'
import type { RequirementStatus } from '@/lib/types'
import { useI18n } from '@/i18n/I18nContext'

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  context: Target,
  users: Users,
  scope: Crop,
  flow: GitBranch,
  data: Database,
  dependencies: Workflow,
  nfr: ShieldCheck,
  acceptance: ClipboardCheck,
  planning: ListTodo,
}

export function NewRequirementPage() {
  const navigate = useNavigate()
  const create = useCreateRequirement()
  const { t } = useI18n()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [files, setFiles] = useState<UploadItem[]>([])
  const [errors, setErrors] = useState<Set<string>>(new Set())
  const [serverError, setServerError] = useState<string | null>(null)

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }))
  }

  function validate(): boolean {
    const missing = new Set<string>()
    if (!title.trim()) missing.add('title')
    if (!description.trim()) missing.add('description')
    for (const q of ALL_QUESTIONS) {
      if (q.required && !(answers[q.id] ?? '').trim()) missing.add(q.id)
    }
    setErrors(missing)
    if (missing.size > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return false
    }
    return true
  }

  async function handleSave(status: RequirementStatus) {
    setServerError(null)
    if (!validate()) return
    try {
      const req = await create.mutateAsync({
        input: {
          title: title.trim(),
          description: description.trim(),
          status,
          base_answers: cleanAnswers(answers),
        },
        files,
      })
      navigate(`/r/${req.id}`, { replace: true })
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Error al guardar.')
    }
  }

  return (
    <div className="pb-4">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('form.back')}
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          {t('form.title')}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{t('form.subtitle')}</p>
      </div>

      {(errors.size > 0 || serverError) && (
        <Card className="mb-5 flex items-start gap-3 border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            {serverError ? (
              <p>{serverError}</p>
            ) : (
              <p>{t('form.missingRequired')}</p>
            )}
          </div>
        </Card>
      )}

      <div className="space-y-5">
        {/* --- Básico --- */}
        <Card>
          <CardHeader>
            <CardTitle>{t('form.essentialTitle')}</CardTitle>
            <CardDescription>{t('form.essentialDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title" className="flex gap-1">
                {t('form.titleLabel')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('form.titlePlaceholder')}
                className={
                  errors.has('title')
                    ? 'border-destructive focus-visible:ring-destructive'
                    : ''
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description" className="flex gap-1">
                {t('form.descLabel')} <span className="text-destructive">*</span>
              </Label>
              <p className="text-xs text-muted-foreground">{t('form.descHelp')}</p>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                placeholder={t('form.descPlaceholder')}
                className={
                  errors.has('description')
                    ? 'border-destructive focus-visible:ring-destructive'
                    : ''
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* --- Preguntas base por categoría --- */}
        {QUESTION_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] ?? ListTodo
          return (
            <Card key={cat.id}>
              <CardHeader className="flex-row items-start gap-3 space-y-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <CardTitle>{t(`categories.${cat.id}.title`)}</CardTitle>
                  <CardDescription>
                    {t(`categories.${cat.id}.desc`)}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {cat.questions.map((q) => (
                  <QuestionField
                    key={q.id}
                    question={q}
                    value={answers[q.id] ?? ''}
                    onChange={(v) => setAnswer(q.id, v)}
                    invalid={errors.has(q.id)}
                  />
                ))}
              </CardContent>
            </Card>
          )
        })}

        {/* --- Archivos --- */}
        <Card>
          <CardHeader className="flex-row items-start gap-3 space-y-0">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Paperclip className="h-5 w-5" />
            </span>
            <div>
              <CardTitle>{t('form.filesTitle')}</CardTitle>
              <CardDescription>{t('form.filesDesc')}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <FilePicker value={files} onChange={setFiles} />
          </CardContent>
        </Card>
      </div>

      {/* --- Acciones --- */}
      <div className="sticky bottom-0 z-10 mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border bg-background/85 py-4 backdrop-blur">
        <span className="mr-auto text-xs text-muted-foreground">
          {files.length > 0 &&
            t('form.filesReady', { count: files.length })}
        </span>
        <Button
          variant="outline"
          onClick={() => handleSave('draft')}
          loading={create.isPending}
        >
          <Save className="h-4 w-4" />
          {t('form.saveDraft')}
        </Button>
        <Button onClick={() => handleSave('ready')} loading={create.isPending}>
          <Send className="h-4 w-4" />
          {t('form.saveReady')}
        </Button>
      </div>
    </div>
  )
}

/** Quita respuestas vacías antes de guardar. */
function cleanAnswers(answers: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(answers)) {
    if (v && v.trim()) out[k] = v.trim()
  }
  return out
}
