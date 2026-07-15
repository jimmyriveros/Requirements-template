import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, CheckCircle2 } from 'lucide-react'
import { useAuth } from './AuthContext'
import { useI18n } from '@/i18n/I18nContext'
import { Brand } from '@/components/Brand'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Card } from '@/components/ui/Card'

type Mode = 'signin' | 'signup'

export function LoginPage() {
  const { signIn, signUp } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmSent, setConfirmSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (mode === 'signin') {
        await signIn(email, password)
        navigate('/', { replace: true })
      } else {
        const { needsConfirm } = await signUp(email, password)
        if (needsConfirm) {
          setConfirmSent(true)
        } else {
          navigate('/', { replace: true })
        }
      }
    } catch (err) {
      setError(translateError(err, t))
    } finally {
      setLoading(false)
    }
  }

  if (confirmSent) {
    return (
      <Shell>
        <Card className="p-8 text-center">
          <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-success" />
          <h1 className="text-lg font-semibold">{t('auth.checkEmailTitle')}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t('auth.checkEmailBody', { email })}
          </p>
          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => {
              setConfirmSent(false)
              setMode('signin')
            }}
          >
            {t('auth.backToSignIn')}
          </Button>
        </Card>
      </Shell>
    )
  }

  return (
    <Shell>
      <Card className="p-8">
        <h1 className="text-xl font-semibold tracking-tight">
          {mode === 'signin' ? t('auth.signInTitle') : t('auth.signUpTitle')}
        </h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          {mode === 'signin'
            ? t('auth.signInSubtitle')
            : t('auth.signUpSubtitle')}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">{t('auth.email')}</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
                placeholder={t('auth.emailPlaceholder')}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">{t('auth.password')}</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                autoComplete={
                  mode === 'signin' ? 'current-password' : 'new-password'
                }
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9"
                placeholder={t('auth.passwordPlaceholder')}
              />
            </div>
          </div>

          {error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" loading={loading}>
            {mode === 'signin' ? t('auth.signInCta') : t('auth.signUpCta')}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          {mode === 'signin' ? (
            <>
              {t('auth.noAccount')}{' '}
              <button
                className="font-medium text-primary hover:underline"
                onClick={() => {
                  setMode('signup')
                  setError(null)
                }}
              >
                {t('auth.signUpLink')}
              </button>
            </>
          ) : (
            <>
              {t('auth.hasAccount')}{' '}
              <button
                className="font-medium text-primary hover:underline"
                onClick={() => {
                  setMode('signin')
                  setError(null)
                }}
              >
                {t('auth.signInLink')}
              </button>
            </>
          )}
        </div>
      </Card>
    </Shell>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12">
      <div className="mb-8 flex items-center justify-between">
        <Brand />
        <LanguageToggle />
      </div>
      {children}
    </div>
  )
}

function translateError(
  err: unknown,
  t: (path: string) => string,
): string {
  const msg = err instanceof Error ? err.message : String(err)
  if (/invalid login credentials/i.test(msg))
    return t('auth.errInvalidCredentials')
  if (/already registered/i.test(msg)) return t('auth.errAlreadyRegistered')
  if (/password should be at least/i.test(msg))
    return t('auth.errShortPassword')
  return msg
}
