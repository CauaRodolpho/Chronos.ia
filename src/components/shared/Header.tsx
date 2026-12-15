import { Clock, Moon, Sun, TrendingUp, Wallet } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import { useTheme } from '@/hooks/useTheme'

import { Button } from './Button'
import { Divider } from './Divider'

export function Header() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-(--border) px-3 py-3 sm:px-6">
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-full">
            <Wallet size={20} className="text-primary-foreground" />
          </div>
          <Link to="/">
            <span className="text-lg font-bold">
              <span className="text-muted-foreground font-medium">Chronos</span>
              <span className="font-extrabold">.ai</span>
            </span>
          </Link>
        </div>

        {/* Actions Buttons */}
        <div className="flex items-center gap-1">
          <Button
            aria-label="Nova Simulação"
            className="h-11 w-11 px-0 sm:h-auto sm:w-auto sm:px-4"
            variant="secondary"
            icon={TrendingUp}
            onClick={() => void navigate('/')}
          >
            <span className="hidden sm:inline">Nova Simulação</span>
          </Button>
          <Button
            aria-label="Histórico"
            className="h-11 w-11 px-0 sm:h-auto sm:w-auto sm:px-4"
            variant="ghost"
            icon={Clock}
            onClick={() => void navigate('/historico')}
          >
            <span className="hidden sm:inline">Histórico</span>
          </Button>
          <Divider orientation="vertical" />
          <Button
            aria-label={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
            className="h-11 w-11 px-0 sm:h-auto sm:w-auto sm:px-4"
            variant="ghost"
            icon={theme === 'light' ? Moon : Sun}
            onClick={toggleTheme}
          />
        </div>
      </nav>
    </header>
  )
}
