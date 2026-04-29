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
    const body = await req.json().catch(() => null);
    if (!body) {
      return new Response(JSON.stringify({ error: 'Invalid body' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { application_id, action, session_token, notes } = body as {
      application_id: string;
      action: 'approve' | 'reject';
      session_token: string;
      notes?: string;
    };

    if (!application_id || !action || !session_token) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Validate session token
    const { data: session, error: sessionError } = await supabase
      .from('admin_sessions')
      .select('*')
      .eq('session_token', session_token)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();

    if (sessionError || !session) {
      return new Response(JSON.stringify({ error: 'Invalid or expired session' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get application data
    const { data: application, error: appError } = await supabase
      .from('partner_applications')
      .select('*')
      .eq('id', application_id)
      .maybeSingle();

    if (appError || !application) {
      return new Response(JSON.stringify({ error: 'Application not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const newStatus = action === 'approve' ? 'approved' : 'rejected';

    // Update status in DB
    const { error: updateError } = await supabase
      .from('partner_applications')
      .update({ status: newStatus })
      .eq('id', application_id);

    if (updateError) {
      return new Response(JSON.stringify({ error: 'Failed to update status' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Send email notification
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (RESEND_API_KEY) {
      const isApproved = action === 'approve';

      const approvedHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #faf9f7; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; border: 1px solid #f0ede8;">
            <div style="background: linear-gradient(135deg, #f97316, #ea580c); padding: 40px 32px; text-align: center;">
              <div style="width: 64px; height: 64px; background: rgba(255,255,255,0.2); border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;">
                <span style="font-size: 32px;">🎉</span>
              </div>
              <h1 style="color: white; margin: 0; font-size: 26px; font-weight: 800;">¡Felicidades, ${application.nombre}!</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 15px;">Tu solicitud ha sido aprobada</p>
            </div>
            <div style="padding: 32px;">
              <p style="color: #374151; font-size: 15px; margin: 0 0 16px; line-height: 1.6;">
                Nos complace informarte que tu solicitud para unirte a la red de socios de <strong>Zigo</strong> ha sido <strong style="color: #16a34a;">aprobada</strong>.
              </p>
              <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <h3 style="color: #15803d; font-size: 14px; font-weight: 700; margin: 0 0 12px;">Próximos pasos</h3>
                <ul style="color: #166534; font-size: 13px; margin: 0; padding-left: 20px; line-height: 1.8;">
                  <li>Recibirás acceso a la plataforma Zigo antes del lanzamiento en Mayo 2026</li>
                  <li>Te enviaremos un email con tus credenciales de acceso</li>
                  <li>Podrás configurar tu perfil de socio y comenzar a recibir reservas</li>
                </ul>
              </div>
              ${notes ? `
              <div style="background: #faf9f7; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                <p style="color: #6b7280; font-size: 13px; margin: 0;"><strong>Nota del equipo Zigo:</strong> ${notes}</p>
              </div>
              ` : ''}
              <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                <p style="color: #c2410c; font-size: 13px; margin: 0; font-weight: 600;">🚀 Lanzamiento oficial: Mayo 2026</p>
                <p style="color: #9a3412; font-size: 13px; margin: 6px 0 0;">Eres parte de los socios fundadores de Zigo. ¡Gracias por confiar en nosotros!</p>
              </div>
              <p style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0 0 24px;">
                ¿Tienes preguntas? Escríbenos a <a href="mailto:partners@travelzigo.com" style="color: #f97316; text-decoration: none; font-weight: 600;">partners@travelzigo.com</a>
              </p>
              <div style="text-align: center;">
                <a href="https://travelzigo.com" style="display: inline-block; background: linear-gradient(135deg, #f97316, #ea580c); color: white; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-weight: 700; font-size: 14px;">Visitar Zigo</a>
              </div>
            </div>
            <div style="background: #faf9f7; padding: 20px 32px; text-align: center; border-top: 1px solid #f0ede8;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">© 2026 Zigo · Programa de Socios · Guatemala</p>
            </div>
          </div>
        </body>
        </html>
      `;

      const rejectedHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #faf9f7; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; border: 1px solid #f0ede8;">
            <div style="background: linear-gradient(135deg, #1c0a00, #3d2208); padding: 40px 32px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 26px; font-weight: 800;">Hola, ${application.nombre}</h1>
              <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 15px;">Actualización sobre tu solicitud</p>
            </div>
            <div style="padding: 32px;">
              <p style="color: #374151; font-size: 15px; margin: 0 0 16px; line-height: 1.6;">
                Gracias por tu interés en unirte a la red de socios de <strong>Zigo</strong>. Después de revisar tu solicitud, en este momento no podemos continuar con el proceso.
              </p>
              ${notes ? `
              <div style="background: #faf9f7; border-radius: 12px; padding: 16px; margin-bottom: 24px; border-left: 3px solid #f97316;">
                <p style="color: #374151; font-size: 13px; margin: 0;"><strong>Motivo:</strong> ${notes}</p>
              </div>
              ` : ''}
              <div style="background: #faf9f7; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <p style="color: #6b7280; font-size: 13px; margin: 0; line-height: 1.6;">
                  Si crees que hubo un error o deseas más información, no dudes en contactarnos directamente a <a href="mailto:partners@travelzigo.com" style="color: #f97316; text-decoration: none; font-weight: 600;">partners@travelzigo.com</a>. Estaremos felices de ayudarte.
                </p>
              </div>
              <p style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0 0 24px;">
                Agradecemos tu tiempo y esperamos poder trabajar juntos en el futuro.
              </p>
              <div style="text-align: center;">
                <a href="https://travelzigo.com" style="display: inline-block; background: #1c0a00; color: white; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-weight: 700; font-size: 14px;">Visitar Zigo</a>
              </div>
            </div>
            <div style="background: #faf9f7; padding: 20px 32px; text-align: center; border-top: 1px solid #f0ede8;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">© 2026 Zigo · Programa de Socios · Guatemala</p>
            </div>
          </div>
        </body>
        </html>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Zigo Partners <partners@travelzigo.com>',
          to: [application.email],
          subject: isApproved
            ? '¡Tu solicitud de socio Zigo fue aprobada! 🎉'
            : 'Actualización sobre tu solicitud de socio en Zigo',
          html: isApproved ? approvedHtml : rejectedHtml,
        }),
      });

      if (!resendRes.ok) {
        const err = await resendRes.text();
        console.error('Resend error:', err);
      }
    }

    return new Response(JSON.stringify({ success: true, status: newStatus }), {
      status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('Unexpected error:', String(err));
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
