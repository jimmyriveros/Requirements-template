import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Moon, Sun, User } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { LanguageToggle } from '@/components/LanguageToggle'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/AuthContext'
import { useI18n } from '@/i18n/I18nContext'
import { useTheme } from '@/hooks/useTheme'

export function AppLayout() {
  const { user, signOut } = useAuth()
  const { t } = useI18n()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <Link to="/" className="transition-opacity hover:opacity-80">
            <Brand />
          </Link>
          <div className="flex items-center gap-1.5">
            <LanguageToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              title={t('theme.toggle')}
            >
              {theme === 'dark' ? (
                <Sun className="h-4.5 w-4.5" />
              ) : (
                <Moon className="h-4.5 w-4.5" />
              )}
            </Button>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMenuOpen((o) => !o)}
                className="gap-2"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <User className="h-3.5 w-3.5" />
                </span>
                <span className="hidden max-w-[160px] truncate text-sm sm:inline">
                  {user?.email}
                </span>
              </Button>
              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-56 rounded-lg border border-border bg-popover p-1.5 shadow-lg">
                    <div className="border-b border-border px-2.5 py-2 text-xs text-muted-foreground">
                      {t('nav.signedInAs')}
                      <div className="truncate font-medium text-foreground">
                        {user?.email}
                      </div>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="mt-1 flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground hover:bg-secondary"
                    >
                      <LogOut className="h-4 w-4" />
                      {t('nav.signOut')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-8">
        <Outlet />
      </main>
    </div>
  )
}
