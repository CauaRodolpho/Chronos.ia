import { RefreshCw } from 'lucide-react'

import { Button } from '../../shared/Button'

interface ErrorProps {
  simulationId: string
  message: string
  onRetry: () => void
}

export function Error({ simulationId, message, onRetry }: ErrorProps) {
  if (!simulationId || !message) {
    return null
  }

  return (
    <div
      role="alert"
      className="flex w-full min-w-0 flex-col items-center justify-center gap-3 px-2 py-6 sm:px-6"
    >
      <p className="w-full text-center text-sm wrap-break-word whitespace-normal text-red-500">
        ⚠️ {message}
      </p>
      <Button
        variant="primary"
        className="px-6"
        icon={RefreshCw}
        onClick={onRetry}
      >
        Tentar novamente
      </Button>
    </div>
  )
}
