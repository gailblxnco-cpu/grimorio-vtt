import React from 'react';
import { storage } from '../../lib/storage';

const DATA_KEYS = [
  'grimorio_vtt_user_v1',
  'grimorio_vtt_campaigns_v1',
  'grimorio_vtt_active_campaign_v1'
];

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  downloadRawData = () => {
    const raw = {};
    DATA_KEYS.forEach((k) => {
      raw[k] = storage.get(k);
    });
    const blob = new Blob([JSON.stringify(raw, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grimorio_copia_de_datos.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  resetData = () => {
    if (!window.confirm('Se borrarán los datos guardados en este navegador (campañas, personajes y wiki). ¿Descargaste antes la copia?')) return;
    DATA_KEYS.forEach((k) => storage.remove(k));
    window.location.reload();
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="min-h-screen bg-[#121316] text-[#f5f2eb] flex items-center justify-center p-4">
        <div className="w-full max-w-lg bg-[#1b1d22] border-2 border-[#e40712]/70 rounded-2xl p-6 space-y-4 shadow-2xl">
          <h1 className="font-serif text-2xl font-bold text-[#f5f2eb]">Algo salió mal</h1>
          <p className="text-sm text-[#a8aeb8]">
            La aplicación encontró un error al mostrar esta pantalla. Tus datos siguen guardados en este navegador:
            descarga una copia antes de restablecer nada.
          </p>
          <pre className="text-xs text-[#fca5a5] bg-[#121316] border border-[#323640] rounded-lg p-3 overflow-auto max-h-32 whitespace-pre-wrap">
            {String(this.state.error?.message || this.state.error)}
          </pre>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-full bg-[#e40712] hover:bg-[#c2050f] text-white font-bold text-xs uppercase tracking-wider"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={this.downloadRawData}
              className="px-4 py-2 rounded-full bg-[#24272e] border border-[#d4af37]/50 text-[#d4af37] font-bold text-xs uppercase tracking-wider"
            >
              Descargar copia de los datos
            </button>
            <button
              type="button"
              onClick={this.resetData}
              className="px-4 py-2 rounded-full bg-[#24272e] border border-[#e40712]/60 text-[#fca5a5] font-bold text-xs uppercase tracking-wider"
            >
              Borrar datos y reiniciar
            </button>
          </div>
        </div>
      </div>
    );
  }
}