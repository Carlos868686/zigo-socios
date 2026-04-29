import { useState } from 'react';
import type { PartnerApplication } from '@/pages/admin/hooks/usePartnerApplications';

interface ApplicationCardProps {
  app: PartnerApplication;
  actionLoading: string | null;
  onAction: (id: string, action: 'approve' | 'reject', notes?: string) => Promise<boolean>;
  onSaveNote: (id: string, note: string) => Promise<boolean>;
}

const STATUS_CONFIG = {
  pending:  { label: 'Pendiente',  bg: 'bg-amber-50',  text: 'text-amber-700',  border: 'border-amber-200',  icon: 'ri-time-line' },
  approved: { label: 'Aprobado',   bg: 'bg-green-50',  text: 'text-green-700',  border: 'border-green-200',  icon: 'ri-check-line' },
  rejected: { label: 'Rechazado',  bg: 'bg-red-50',    text: 'text-red-600',    border: 'border-red-200',    icon: 'ri-close-line' },
};

function formatDate(iso: string | null | undefined, fallback = '—') {
  if (!iso) return fallback;
  return new Date(iso).toLocaleDateString('es-GT', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
    timeZone: 'America/Guatemala',
  });
}

function daysSince(iso: string) {
  return Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24));
}

export default function ApplicationCard({ app, actionLoading, onAction, onSaveNote }: ApplicationCardProps) {
  const [expanded, setExpanded]       = useState(false);
  const [showAction, setShowAction]   = useState<'approve' | 'reject' | null>(null);
  const [actionNote, setActionNote]   = useState('');
  const [feedback, setFeedback]       = useState('');

  // Internal notes state
  const [editingNote, setEditingNote] = useState(false);
  const [noteText, setNoteText]       = useState(app.internal_notes ?? '');
  const [noteSaving, setNoteSaving]   = useState(false);
  const [noteSaved, setNoteSaved]     = useState(false);

  const isLoading = actionLoading === app.id;
  const status    = STATUS_CONFIG[app.status];
  const days      = daysSince(app.created_at);

  const handleAction = async (action: 'approve' | 'reject') => {
    const success = await onAction(app.id, action, actionNote.trim() || undefined);
    if (success) {
      setFeedback(action === 'approve' ? 'Aprobado y notificado por email' : 'Rechazado y notificado por email');
      setShowAction(null);
      setActionNote('');
      setTimeout(() => setFeedback(''), 5000);
    } else {
      setFeedback('Error al procesar. Intenta de nuevo.');
      setTimeout(() => setFeedback(''), 4000);
    }
  };

  const handleSaveNote = async () => {
    setNoteSaving(true);
    const ok = await onSaveNote(app.id, noteText);
    setNoteSaving(false);
    if (ok) {
      setEditingNote(false);
      setNoteSaved(true);
      setTimeout(() => setNoteSaved(false), 3000);
    }
  };

  return (
    <div className={`bg-white rounded-xl border transition-all ${app.status === 'pending' ? 'border-orange-100' : 'border-gray-100'}`}>

      {/* ── HEADER ── */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-xl flex-shrink-0">
              <i className="ri-building-line text-orange-500"></i>
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 text-sm truncate">{app.nombre}</p>
              <p className="text-xs text-gray-500 truncate">{app.empresa}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs text-gray-400">{app.tipo_servicio}</span>
                <span className="text-gray-300 text-xs">·</span>
                <span className="text-xs text-gray-400">{app.ciudad}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Internal note indicator */}
            {app.internal_notes && (
              <div className="w-6 h-6 flex items-center justify-center" title="Tiene nota interna">
                <i className="ri-sticky-note-line text-amber-400 text-sm"></i>
              </div>
            )}
            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${status.bg} ${status.text} ${status.border}`}>
              <i className={`${status.icon} text-xs`}></i>
              {status.label}
            </span>
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
            >
              <i className={`${expanded ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Quick info row */}
        <div className="flex items-center gap-4 mt-3 flex-wrap">
          <a href={`mailto:${app.email}`} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-orange-500 transition-colors cursor-pointer">
            <i className="ri-mail-line text-xs"></i>
            {app.email}
          </a>
          <a href={`tel:${app.telefono}`} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-orange-500 transition-colors cursor-pointer">
            <i className="ri-phone-line text-xs"></i>
            {app.telefono}
          </a>
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <i className="ri-calendar-line text-xs"></i>
            {formatDate(app.created_at)}
          </span>
          {app.como_conociste && (
            <span className="flex items-center gap-1.5 text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100">
              <i className="ri-megaphone-line text-xs"></i>
              {app.como_conociste}
            </span>
          )}
        </div>
      </div>

      {/* ── EXPANDED PANEL ── */}
      {expanded && (
        <div className="border-t border-gray-50">

          {/* Timeline / History */}
          <div className="px-5 pt-4 pb-3">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Historial</p>
            <div className="relative pl-5 space-y-3">
              {/* Vertical line */}
              <div className="absolute left-1.5 top-1 bottom-1 w-px bg-gray-100"></div>

              {/* Registered */}
              <div className="flex items-start gap-3">
                <div className="absolute left-0 w-3 h-3 rounded-full bg-orange-400 border-2 border-white mt-0.5 flex-shrink-0"></div>
                <div>
                  <p className="text-xs font-semibold text-gray-700">Solicitud recibida</p>
                  <p className="text-xs text-gray-400 mt-0.5">{formatDate(app.created_at)} · hace {days} día{days !== 1 ? 's' : ''}</p>
                </div>
              </div>

              {/* Reminder */}
              {app.reminder_sent_at ? (
                <div className="flex items-start gap-3">
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-amber-400 border-2 border-white mt-0.5 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">Recordatorio enviado</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(app.reminder_sent_at)}</p>
                  </div>
                </div>
              ) : app.status === 'pending' ? (
                <div className="flex items-start gap-3">
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-gray-200 border-2 border-white mt-0.5 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs text-gray-400">Sin recordatorio enviado aún</p>
                    {days >= 7 && (
                      <p className="text-xs text-amber-600 font-semibold mt-0.5">⚠ Lleva {days} días pendiente</p>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Decision */}
              {app.decided_at ? (
                <div className="flex items-start gap-3">
                  <div className={`absolute left-0 w-3 h-3 rounded-full border-2 border-white mt-0.5 flex-shrink-0 ${app.status === 'approved' ? 'bg-green-500' : 'bg-red-400'}`}></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">
                      {app.status === 'approved' ? 'Solicitud aprobada' : 'Solicitud rechazada'}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(app.decided_at)}</p>
                  </div>
                </div>
              ) : app.status === 'pending' ? (
                <div className="flex items-start gap-3">
                  <div className="absolute left-0 w-3 h-3 rounded-full bg-gray-200 border-2 border-white mt-0.5 flex-shrink-0 animate-pulse"></div>
                  <div>
                    <p className="text-xs text-gray-400 italic">Pendiente de decisión</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Description */}
          {app.descripcion && (
            <div className="px-5 pb-3">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Descripción del socio</p>
              <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-3">{app.descripcion}</p>
            </div>
          )}

          {/* ── INTERNAL NOTES ── */}
          <div className="px-5 pb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <i className="ri-lock-line text-xs text-gray-400"></i>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Nota interna privada</p>
              </div>
              {!editingNote && (
                <button
                  onClick={() => { setEditingNote(true); setNoteText(app.internal_notes ?? ''); }}
                  className="whitespace-nowrap flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600 font-semibold cursor-pointer transition-colors"
                >
                  <i className={`${app.internal_notes ? 'ri-edit-line' : 'ri-add-line'} text-xs`}></i>
                  {app.internal_notes ? 'Editar' : 'Agregar nota'}
                </button>
              )}
            </div>

            {editingNote ? (
              <div className="space-y-2">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  maxLength={500}
                  rows={3}
                  placeholder="Escribe aquí tus notas privadas sobre este socio. Solo tú puedes verlas."
                  className="w-full border border-amber-200 bg-amber-50/40 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                  autoFocus
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{noteText.length}/500</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingNote(false)}
                      className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleSaveNote}
                      disabled={noteSaving}
                      className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {noteSaving ? <i className="ri-loader-4-line animate-spin text-xs"></i> : <i className="ri-save-line text-xs"></i>}
                      {noteSaving ? 'Guardando...' : 'Guardar'}
                    </button>
                  </div>
                </div>
              </div>
            ) : app.internal_notes ? (
              <div className="bg-amber-50 border border-amber-100 rounded-lg px-3 py-2.5">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{app.internal_notes}</p>
                {noteSaved && (
                  <p className="text-xs text-green-600 font-semibold mt-1.5">
                    <i className="ri-check-line"></i> Nota guardada
                  </p>
                )}
              </div>
            ) : (
              <div className="border border-dashed border-gray-200 rounded-lg px-3 py-2.5 text-center">
                <p className="text-xs text-gray-400">Sin notas internas. Solo tú puedes ver estas notas.</p>
                {noteSaved && (
                  <p className="text-xs text-green-600 font-semibold mt-1">
                    <i className="ri-check-line"></i> Nota eliminada
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ── ACTION BUTTONS ── */}
          {app.status === 'pending' && (
            <div className="px-5 pb-5 border-t border-gray-50 pt-4">
              {feedback ? (
                <div className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium ${feedback.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                  <i className={feedback.includes('Error') ? 'ri-error-warning-line' : 'ri-check-double-line'}></i>
                  {feedback}
                </div>
              ) : showAction ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Nota para el socio <span className="text-gray-400 font-normal">(opcional — se incluye en el email)</span>
                    </label>
                    <textarea
                      value={actionNote}
                      onChange={(e) => setActionNote(e.target.value)}
                      maxLength={300}
                      rows={2}
                      placeholder={showAction === 'approve'
                        ? 'Ej: Bienvenido, te contactaremos pronto con los próximos pasos...'
                        : 'Ej: Por el momento no tenemos disponibilidad en tu ciudad...'}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 transition-colors resize-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAction(showAction)}
                      disabled={isLoading}
                      className={`whitespace-nowrap flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 ${showAction === 'approve' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-500 hover:bg-red-600'}`}
                    >
                      {isLoading
                        ? <i className="ri-loader-4-line animate-spin"></i>
                        : <i className={showAction === 'approve' ? 'ri-check-line' : 'ri-close-line'}></i>}
                      {isLoading ? 'Procesando...' : showAction === 'approve' ? 'Confirmar aprobación' : 'Confirmar rechazo'}
                    </button>
                    <button
                      onClick={() => { setShowAction(null); setActionNote(''); }}
                      className="whitespace-nowrap px-4 py-2.5 rounded-lg border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowAction('approve')}
                    className="whitespace-nowrap flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors cursor-pointer"
                  >
                    <i className="ri-check-line"></i>
                    Aprobar
                  </button>
                  <button
                    onClick={() => setShowAction('reject')}
                    className="whitespace-nowrap flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors cursor-pointer"
                  >
                    <i className="ri-close-line"></i>
                    Rechazar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
