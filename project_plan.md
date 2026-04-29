# Zigo Socios - Landing Page de Afiliados

## 1. Descripción del Proyecto
Página de aterrizaje temporal para atraer socios/afiliados a la plataforma Zigo. Zigo es una empresa de servicios de viaje que conecta a usuarios con aerolíneas, hoteles, taxis, restaurantes, tours, traductores, renta de autos y tiendas locales. El objetivo es captar registros de potenciales socios con una propuesta de valor clara.

## 2. Estructura de Páginas
- `/` - Página principal (landing de socios)
- `/destinos` - Página de destinos turísticos de Guatemala
- `/gracias` - Página de confirmación post-registro (noindex)
- `/legal` - Política de privacidad y términos de uso
- `/og-preview` - Vista previa de imagen OG para redes sociales
- `/admin` - Panel de administración (oculto, acceso con 2FA)

## 3. Funcionalidades Core
- [x] Hero section con CTA clara
- [x] Formulario de registro de socios (nombre, empresa, email, teléfono, tipo de servicio)
- [x] Sección de beneficios para socios
- [x] Sección de servicios ofrecidos por Zigo
- [x] Sección de contacto
- [x] Página de confirmación post-registro
- [x] Integración con Supabase (tabla partner_applications)
- [x] Email de confirmación al socio (via Resend)
- [x] Email de notificación interna a partners@travelzigo.com
- [x] Panel de administración con autenticación 2FA
- [x] Notificación de aprobación/rechazo a socios por email

## 4. Modelo de Datos (Supabase)

### Tabla: partner_applications
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK auto |
| nombre | text | Nombre del solicitante |
| empresa | text | Nombre de la empresa |
| email | text | Email de contacto |
| telefono | text | Teléfono |
| ciudad | text | Ciudad/región |
| tipo_servicio | text | Categoría de servicio |
| descripcion | text | Descripción opcional |
| status | text | pending / approved / rejected |
| created_at | timestamptz | Fecha de registro |

### Tabla: admin_otp_tokens
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK auto |
| email | text | Email del admin |
| token | text | Código OTP de 6 dígitos |
| expires_at | timestamptz | Expiración (10 min) |
| used | boolean | Si ya fue usado |

### Tabla: admin_sessions
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK auto |
| email | text | Email del admin |
| session_token | text | Token de sesión (64 hex chars) |
| expires_at | timestamptz | Expiración (8 horas) |

## 5. Integraciones
- Supabase: ✅ Conectado — base de datos + Edge Functions
- Resend: Pendiente configurar RESEND_API_KEY en Supabase Secrets
- Shopify: No requerido
- Stripe: No requerido

## 6. Edge Functions
- `register-partner` — Guarda solicitud en DB + envía emails (confirmación al socio + notificación interna)
- `admin-auth` — Valida credenciales admin y envía OTP por email
- `admin-verify-otp` — Verifica OTP y crea sesión de 8 horas
- `notify-partner-status` — Actualiza status en DB + envía email de aprobación/rechazo al socio

## 7. Configuración pendiente (Supabase Secrets)
- `RESEND_API_KEY` — API key de Resend para envío de emails
- `ADMIN_EMAIL` — Email del administrador (para login en /admin)
- `ADMIN_PASSWORD` — Contraseña del administrador

## 8. Plan de Desarrollo

### Fase 1: Landing Page Completa ✅
- Objetivo: Construir la página de aterrizaje lista para lanzar
- Entregable: Página única con todas las secciones funcionales y formulario activo

### Fase 2: Backend + Emails ✅
- Objetivo: Conectar formulario con Supabase y sistema de emails
- Entregable: Formulario guarda en DB, emails automáticos funcionando

### Fase 3: Panel de Administración ✅
- Objetivo: Panel privado para gestionar solicitudes de socios
- Entregable: /admin con login 2FA, listado de solicitudes, aprobación/rechazo con notificación por email