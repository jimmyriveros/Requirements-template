import type { BaseQuestion } from './questions'
import { useI18n } from '@/i18n/I18nContext'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Label } from '@/components/ui/Label'
import { cn } from '@/lib/utils'

interface Props {
  question: BaseQuestion
  value: string
  onChange: (value: string) => void
  invalid?: boolean
}

export function QuestionField({ question, value, onChange, invalid }: Props) {
  const { t } = useI18n()
  const id = `q-${question.id}`
  const label = t(`questions.${question.id}.label`)
  const help = t(`questions.${question.id}.help`)
  const placeholder = t(`questions.${question.id}.placeholder`)
  // Si la clave no existe, t() devuelve la ruta: la tratamos como "sin valor".
  const hasHelp = help !== `questions.${question.id}.help`
  const hasPlaceholder = placeholder !== `questions.${question.id}.placeholder`

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="flex items-start gap-1">
        <span>{label}</span>
        {question.required && <span className="text-destructive">*</span>}
      </Label>
      {hasHelp && <p className="text-xs text-muted-foreground">{help}</p>}

      {question.type === 'textarea' && (
        <Textarea
          id={id}
          value={value}
          placeholder={hasPlaceholder ? placeholder : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            invalid && 'border-destructive focus-visible:ring-destructive',
          )}
        />
      )}

      {question.type === 'text' && (
        <Input
          id={id}
          value={value}
          placeholder={hasPlaceholder ? placeholder : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            invalid && 'border-destructive focus-visible:ring-destructive',
          )}
        />
      )}

      {question.type === 'select' && (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            !value && 'text-muted-foreground',
          )}
        >
          <option value="">{t('question.select')}</option>
          {question.options?.map((opt) => (
            <option key={opt} value={opt} className="text-foreground">
              {t(`questions.${question.id}.options.${opt}`)}
            </option>
          ))}
        </select>
      )}

      {invalid && (
        <p className="text-xs text-destructive">{t('question.required')}</p>
      )}
    </div>
  )
}
