import { Database, KeyRound, Play, Terminal } from 'lucide-react'
import { Brand } from './Brand'
import { Card } from './ui/Card'
import { LanguageToggle } from './LanguageToggle'
import { useI18n } from '@/i18n/I18nContext'

function Step({
  n,
  icon,
  title,
  children,
}: {
  n: number
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          {n}
        </span>
      </div>
      <div className="pb-6">
        <div className="mb-1 flex items-center gap-2 font-medium">
          {icon}
          {title}
        </div>
        <div className="text-sm text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-foreground [&_code]:text-[13px]">
          {children}
        </div>
      </div>
    </div>
  )
}

export function SetupScreen() {
  const { t } = useI18n()
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-5 py-12">
      <div className="mb-8 flex items-center justify-between">
        <Brand />
        <LanguageToggle />
      </div>
      <Card className="p-8">
        <h1 className="text-xl font-semibold tracking-tight">
          {t('setup.title')}
        </h1>
        <p className="mt-1.5 mb-8 text-sm text-muted-foreground">
          {t('setup.subtitle')}
        </p>

        <Step
          n={1}
          icon={<Database className="h-4 w-4 text-primary" />}
          title={t('setup.step1Title')}
        >
          {t('setup.step1a')} <code>supabase.com</code>
          {t('setup.step1b')}
        </Step>

        <Step
          n={2}
          icon={<Terminal className="h-4 w-4 text-primary" />}
          title={t('setup.step2Title')}
        >
          {t('setup.step2a')} <code>SQL Editor → New query</code>
          {t('setup.step2b')} <code>supabase/schema.sql</code>{' '}
          {t('setup.step2c')} <code>Run</code>.
        </Step>

        <Step
          n={3}
          icon={<KeyRound className="h-4 w-4 text-primary" />}
          title={t('setup.step3Title')}
        >
          {t('setup.step3a')} <code>Project Settings → API</code>{' '}
          {t('setup.step3b')} <code>Project URL</code> {t('setup.step3c')}{' '}
          <code>anon public</code>
          {t('setup.step3d')} <code>.env.local</code>
          {t('setup.step3e')}
          <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-3 text-[12.5px] text-foreground">
            {`VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...`}
          </pre>
        </Step>

        <Step
          n={4}
          icon={<Play className="h-4 w-4 text-primary" />}
          title={t('setup.step4Title')}
        >
          {t('setup.step4a')} <code>npm run dev</code>
          {t('setup.step4b')}
        </Step>
      </Card>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        {t('setup.footer')}
      </p>
    </div>
  )
}
