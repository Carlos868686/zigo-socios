import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate session token from request body
    let sessionToken: string | null = null;
    let manualTrigger = false;

    if (req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      sessionToken = body?.session_token ?? null;
      manualTrigger = true;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Validate session if triggered manually from admin panel
    if (manualTrigger && sessionToken) {
      const { data: session } = await supabase
        .from('admin_sessions')
        .select('id, expires_at')
        .eq('token', sessionToken)
        .maybeSingle();

      if (!session || new Date(session.expires_at) < new Date()) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    // Find pending applications older than 7 days that haven't received a reminder
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const { data: pendingApps, error: fetchError } = await supabase
      .from('partner_applications')
      .select('id, nombre, empresa, email, telefono, ciudad, tipo_servicio, created_at, reminder_sent_at')
      .eq('status', 'pending')
      .lt('created_at', sevenDaysAgo.toISOString())
      .or('reminder_sent_at.is.null,reminder_sent_at.lt.' + sevenDaysAgo.toISOString());

    if (fetchError) {
      console.error('Fetch error:', fetchError);
      return new Response(
        JSON.stringify({ error: 'Database error', details: fetchError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!pendingApps || pendingApps.length === 0) {
      return new Response(
        JSON.stringify({ success: true, message: 'No pending applications need reminders', sent: 0 }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    let sentCount = 0;
    const errors: string[] = [];

    for (const app of pendingApps) {
      const registrationDate = new Date(app.created_at).toLocaleDateString('es-GT', {
        timeZone: 'America/Guatemala',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      const daysPending = Math.floor(
        (Date.now() - new Date(app.created_at).getTime()) / (1000 * 60 * 60 * 24)
      );

      const reminderHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #faf9f7; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; border: 1px solid #f0ede8;">
            <div style="background: linear-gradient(135deg, #f97316, #ea580c); padding: 40px 32px; text-align: center;">
              <div style="width: 64px; height: 64px; background: rgba(255,255,255,0.2); border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 28px;">⏳</span>
              </div>
              <h1 style="color: white; margin: 0; font-size: 26px; font-weight: 800;">Tu solicitud sigue activa</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 15px;">Estamos revisando tu registro en Zigo</p>
            </div>
            <div style="padding: 32px;">
              <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Hola <strong>${app.nombre}</strong>,</p>
              <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0 0 20px;">
                Queremos recordarte que tu solicitud para unirte a la red de socios de <strong>Zigo</strong> sigue en proceso de revisión. 
                Han pasado <strong>${daysPending} días</strong> desde que te registraste el <strong>${registrationDate}</strong>.
              </p>
              <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <h3 style="color: #c2410c; font-size: 13px; font-weight: 700; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Tu registro</h3>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 5px 0; color: #9a3412; font-size: 13px; width: 40%;">Empresa:</td>
                    <td style="padding: 5px 0; color: #7c2d12; font-size: 13px; font-weight: 700;">${app.empresa}</td>
                  </tr>
                  <tr>
                    <td style="padding: 5px 0; color: #9a3412; font-size: 13px;">Servicio:</td>
                    <td style="padding: 5px 0; color: #7c2d12; font-size: 13px; font-weight: 700;">${app.tipo_servicio}</td>
                  </tr>
                  <tr>
                    <td style="padding: 5px 0; color: #9a3412; font-size: 13px;">Ciudad:</td>
                    <td style="padding: 5px 0; color: #7c2d12; font-size: 13px; font-weight: 700;">${app.ciudad}</td>
                  </tr>
                </table>
              </div>
              <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                <p style="color: #15803d; font-size: 13px; margin: 0; font-weight: 600;">🚀 Lanzamiento oficial: Mayo 2026</p>
                <p style="color: #166534; font-size: 13px; margin: 6px 0 0; line-height: 1.5;">
                  Seguimos trabajando para que todo esté listo para el lanzamiento. Como socio fundador, tendrás acceso prioritario y condiciones especiales.
                </p>
              </div>
              <p style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0 0 8px;">
                Si tienes preguntas o quieres actualizar tu información, escríbenos:
              </p>
              <p style="margin: 0 0 24px;">
                <a href="mailto:partners@travelzigo.com" style="color: #f97316; text-decoration: none; font-weight: 700; font-size: 14px;">partners@travelzigo.com</a>
              </p>
              <div style="text-align: center;">
                <a href="https://travelzigo.com" style="display: inline-block; background: linear-gradient(135deg, #f97316, #ea580c); color: white; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-weight: 700; font-size: 14px;">Visitar Zigo</a>
              </div>
            </div>
            <div style="background: #faf9f7; padding: 20px 32px; text-align: center; border-top: 1px solid #f0ede8;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">© 2026 Zigo · Programa de Socios · Guatemala</p>
              <p style="color: #9ca3af; font-size: 12px; margin: 4px 0 0;">
                Recibiste este email porque te registraste como socio en travelzigo.com
              </p>
            </div>
          </div>
        </body>
        </html>
      `;

      if (RESEND_API_KEY) {
        try {
          const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: 'Zigo Partners <partners@travelzigo.com>',
              to: [app.email],
              subject: `${app.nombre}, tu solicitud de socio en Zigo sigue activa ⏳`,
              html: reminderHtml,
            }),
          });

          if (res.ok) {
            // Mark reminder as sent
            await supabase
              .from('partner_applications')
              .update({ reminder_sent_at: new Date().toISOString() })
              .eq('id', app.id);
            sentCount++;
          } else {
            const errText = await res.text();
            errors.push(`${app.email}: ${errText}`);
          }
        } catch (e) {
          errors.push(`${app.email}: ${String(e)}`);
        }
      } else {
        // No Resend key — just mark as would-have-sent for testing
        console.log(`[DRY RUN] Would send reminder to: ${app.email} (${app.nombre})`);
        sentCount++;
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Reminders processed`,
        total_pending: pendingApps.length,
        sent: sentCount,
        errors: errors.length > 0 ? errors : undefined,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (err) {
    console.error('Unexpected error:', String(err));
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: String(err) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
