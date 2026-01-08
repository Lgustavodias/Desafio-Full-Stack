'use client'

interface ConfirmModalProps {
  title: string
  message: string
  warningMessage?: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmModal({
  title,
  message,
  warningMessage,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 px-8 py-6 shadow-2xl border border-slate-700/50">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>

        <p className="mb-4 text-slate-300">{message}</p>

        {warningMessage && (
          <div className="mb-6 rounded-lg bg-yellow-500/10 border border-yellow-500/50 px-4 py-3 text-sm text-yellow-400">
            ⚠️ {warningMessage}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-slate-600 px-4 py-2.5 font-medium text-slate-300 transition-all hover:bg-slate-700/50 hover:text-white"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2.5 font-semibold text-white shadow-lg shadow-blue-500/50 transition-all hover:scale-105"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
