import type { PartnerApplication } from '@/pages/admin/hooks/usePartnerApplications';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendiente',
  approved: 'Aprobado',
  rejected: 'Rechazado',
};

function escapeCsvCell(value: string | undefined | null): string {
  const str = value ?? '';
  // If contains comma, newline or quote — wrap in quotes and escape inner quotes
  if (str.includes(',') || str.includes('\n') || str.includes('"')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportApplicationsToCsv(
  applications: PartnerApplication[],
  filename = 'socios-zigo'
): void {
  const headers = [
    'ID',
    'Fecha de registro',
    'Nombre',
    'Empresa',
    'Email',
    'Teléfono',
    'Ciudad',
    'Tipo de servicio',
    '¿Cómo nos conociste?',
    'Descripción',
    'Estado',
  ];

  const rows = applications.map((app) => [
    escapeCsvCell(app.id),
    escapeCsvCell(
      new Date(app.created_at).toLocaleString('es-GT', {
        timeZone: 'America/Guatemala',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    ),
    escapeCsvCell(app.nombre),
    escapeCsvCell(app.empresa),
    escapeCsvCell(app.email),
    escapeCsvCell(app.telefono),
    escapeCsvCell(app.ciudad),
    escapeCsvCell(app.tipo_servicio),
    escapeCsvCell((app as PartnerApplication & { como_conociste?: string }).como_conociste),
    escapeCsvCell(app.descripcion),
    escapeCsvCell(STATUS_LABELS[app.status] ?? app.status),
  ]);

  // BOM for Excel UTF-8 compatibility
  const bom = '\uFEFF';
  const csvContent = bom + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `${filename}-${date}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
