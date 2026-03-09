'use client';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  exiting?: boolean;
}

const TOAST_ICONS: Record<ToastType, string> = {
  success: '✅',
  error: '❌',
  info: 'ℹ️',
  warning: '⚠️',
};

const TOAST_STYLES: Record<ToastType, string> = {
  success: 'border-emerald-700 bg-emerald-900/80',
  error: 'border-red-700 bg-red-900/80',
  info: 'border-blue-700 bg-blue-900/80',
  warning: 'border-yellow-700 bg-yellow-900/80',
};

interface ToastItemProps {
  toast: Toast;
  onClose: (id: string) => void;
}

export function ToastItem({ toast, onClose }: ToastItemProps) {
  return (
    <div
      className={`
        flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-md
        text-white shadow-2xl min-w-[280px] max-w-[380px]
        ${TOAST_STYLES[toast.type]}
        ${toast.exiting ? 'toast-exit' : 'toast-enter'}
      `}
      role="alert"
    >
      <span className="text-lg flex-shrink-0 mt-0.5">{TOAST_ICONS[toast.type]}</span>
      <p className="text-sm flex-1 leading-relaxed">{toast.message}</p>
      <button
        onClick={() => onClose(toast.id)}
        className="text-white/60 hover:text-white flex-shrink-0 transition-colors text-lg leading-none"
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}
