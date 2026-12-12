import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';

/** Notificación flotante global para feedback de guardado, exportación y errores. */
export default function ToastNotification() {
  const { toast } = useCampaign();
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border shadow-2xl transition-all ${
        isError
          ? 'bg-[#1e1518] border-[#ef4444] text-[#fca5a5]'
          : 'bg-[#12221c] border-[#10b981] text-[#6ee7b7]'
      }`}
    >
      {isError ? (
        <AlertTriangle className="w-5 h-5 text-[#ef4444]" />
      ) : (
        <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
      )}
      <span className="text-sm font-medium">{toast.msg}</span>
    </div>
  );
}
