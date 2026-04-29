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

    if (!body || typeof body !== 'object') {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { nombre, empresa, email, telefono, ciudad, tipo_servicio, descripcion, como_conociste } = body as Record<string, string>;

    if (!nombre || !empresa || !email || !telefono || !ciudad || !tipo_servicio) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields', received: Object.keys(body) }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({ error: 'Server configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: insertedRow, error: dbError } = await supabase
      .from('partner_applications')
      .insert({
        nombre: nombre.trim(),
        empresa: empresa.trim(),
        email: email.trim().toLowerCase(),
        telefono: telefono.trim(),
        ciudad: ciudad.trim(),
        tipo_servicio: tipo_servicio.trim(),
        descripcion: descripcion ? descripcion.trim() : '',
        como_conociste: como_conociste ? como_conociste.trim() : '',
        status: 'pending',
      })
      .select('id, created_at')
      .maybeSingle();

    if (dbError) {
      console.error('DB error:', JSON.stringify(dbError));
      return new Response(
        JSON.stringify({ error: 'Database error', details: dbError.message }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const applicationId = insertedRow?.id ?? 'N/A';
    const createdAt = insertedRow?.created_at
      ? new Date(insertedRow.created_at).toLocaleString('es-GT', { timeZone: 'America/Guatemala' })
      : new Date().toLocaleString('es-GT', { timeZone: 'America/Guatemala' });

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (RESEND_API_KEY) {
      const confirmationHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #faf9f7; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; border: 1px solid #f0ede8;">
            <div style="background: linear-gradient(135deg, #f97316, #ea580c); padding: 40px 32px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 800;">¡Bienvenido a Zigo!</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 15px;">Tu solicitud de socio ha sido recibida</p>
            </div>
            <div style="padding: 32px;">
              <p style="color: #374151; font-size: 16px; margin: 0 0 16px;">Hola <strong>${nombre}</strong>,</p>
              <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 0 0 24px;">
                Gracias por registrarte como socio de <strong>Zigo</strong>. Hemos recibido tu solicitud y estamos emocionados de tenerte como parte de nuestra red de servicios de viaje en Guatemala.
              </p>
              <div style="background: #faf9f7; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <h3 style="color: #111827; font-size: 14px; font-weight: 700; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Datos de tu registro</h3>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr><td style="padding: 6px 0; color: #6b7280; font-size: 13px; width: 40%;">Empresa:</td><td style="padding: 6px 0; color: #111827; font-size: 13px; font-weight: 600;">${empresa}</td></tr>
                  <tr><td style="padding: 6px 0; color: #6b7280; font-size: 13px;">Servicio:</td><td style="padding: 6px 0; color: #111827; font-size: 13px; font-weight: 600;">${tipo_servicio}</td></tr>
                  <tr><td style="padding: 6px 0; color: #6b7280; font-size: 13px;">Ciudad:</td><td style="padding: 6px 0; color: #111827; font-size: 13px; font-weight: 600;">${ciudad}</td></tr>
                  <tr><td style="padding: 6px 0; color: #6b7280; font-size: 13px;">Teléfono:</td><td style="padding: 6px 0; color: #111827; font-size: 13px; font-weight: 600;">${telefono}</td></tr>
                  <tr><td style="padding: 6px 0; color: #6b7280; font-size: 13px;">Fecha:</td><td style="padding: 6px 0; color: #111827; font-size: 13px; font-weight: 600;">${createdAt}</td></tr>
                </table>
              </div>
              <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
                <p style="color: #c2410c; font-size: 13px; margin: 0; font-weight: 600;">🚀 Lanzamiento oficial: Mayo 2026</p>
                <p style="color: #9a3412; font-size: 13px; margin: 6px 0 0; line-height: 1.5;">Serás parte de los socios fundadores de Zigo. Te notificaremos con todos los detalles antes del lanzamiento.</p>
              </div>
              <p style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0 0 24px;">
                Si tienes alguna pregunta, puedes escribirnos a <a href="mailto:partners@travelzigo.com" style="color: #f97316; text-decoration: none; font-weight: 600;">partners@travelzigo.com</a>
              </p>
              <div style="text-align: center;">
                <a href="https://travelzigo.com" style="display: inline-block; background: linear-gradient(135deg, #f97316, #ea580c); color: white; text-decoration: none; padding: 12px 32px; border-radius: 8px; font-weight: 700; font-size: 14px;">Visitar Zigo</a>
              </div>
            </div>
            <div style="background: #faf9f7; padding: 20px 32px; text-align: center; border-top: 1px solid #f0ede8;">
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">© 2026 Zigo · Programa de Socios · Guatemala</p>
              <p style="color: #9ca3af; font-size: 12px; margin: 4px 0 0;">partners@travelzigo.com</p>
            </div>
          </div>
        </body>
        </html>
      `;

      const internalHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #f3f4f6; margin: 0; padding: 0;">
          <div style="max-width: 600px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden; border: 1px solid #e5e7eb;">
            <div style="background: #1c0a00; padding: 24px 32px;">
              <h1 style="color: #f97316; margin: 0; font-size: 20px; font-weight: 800; display: inline;">Zigo</h1>
              <span style="color: #9ca3af; font-size: 14px; margin-left: 8px;">· Nueva solicitud de socio</span>
            </div>
            <div style="padding: 32px;">
              <div style="background: #fff7ed; border-left: 4px solid #f97316; padding: 12px 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px;">
                <p style="color: #c2410c; font-size: 13px; font-weight: 700; margin: 0;">Nueva solicitud recibida — ID: ${applicationId}</p>
                <p style="color: #9a3412; font-size: 12px; margin: 4px 0 0;">${createdAt} (Guatemala)</p>
              </div>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr style="background: #f9fafb;">
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; width: 35%; border-bottom: 1px solid #f3f4f6;">Nombre</td>
                  <td style="padding: 10px 12px; color: #111827; border-bottom: 1px solid #f3f4f6;">${nombre}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">Empresa</td>
                  <td style="padding: 10px 12px; color: #111827; border-bottom: 1px solid #f3f4f6;">${empresa}</td>
                </tr>
                <tr style="background: #f9fafb;">
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">Email</td>
                  <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6;"><a href="mailto:${email}" style="color: #f97316; text-decoration: none; font-weight: 600;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">Teléfono</td>
                  <td style="padding: 10px 12px; color: #111827; border-bottom: 1px solid #f3f4f6;"><a href="tel:${telefono}" style="color: #111827; text-decoration: none;">${telefono}</a></td>
                </tr>
                <tr style="background: #f9fafb;">
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">Ciudad</td>
                  <td style="padding: 10px 12px; color: #111827; border-bottom: 1px solid #f3f4f6;">${ciudad}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">Tipo de servicio</td>
                  <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6;"><span style="background: #fff7ed; color: #c2410c; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 20px;">${tipo_servicio}</span></td>
                </tr>
                ${como_conociste ? `
                <tr style="background: #f9fafb;">
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; border-bottom: 1px solid #f3f4f6;">¿Cómo nos conoció?</td>
                  <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6;"><span style="background: #eff6ff; color: #1d4ed8; font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 20px;">${como_conociste}</span></td>
                </tr>
                ` : ''}
                ${descripcion ? `
                <tr>
                  <td style="padding: 10px 12px; color: #6b7280; font-weight: 600; vertical-align: top;">Descripción</td>
                  <td style="padding: 10px 12px; color: #374151; line-height: 1.5;">${descripcion}</td>
                </tr>
                ` : ''}
              </table>
              <div style="margin-top: 24px; text-align: center;">
                <a href="https://supabase.com/dashboard" style="display: inline-block; background: #1c0a00; color: white; text-decoration: none; padding: 10px 24px; border-radius: 8px; font-weight: 700; font-size: 13px; margin-right: 8px;">Ver en Supabase</a>
                <a href="mailto:${email}?subject=Tu solicitud de socio en Zigo" style="display: inline-block; background: #f97316; color: white; text-decoration: none; padding: 10px 24px; border-radius: 8px; font-weight: 700; font-size: 13px;">Responder al socio</a>
              </div>
            </div>
            <div style="background: #f9fafb; padding: 16px 32px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="color: #9ca3af; font-size: 11px; margin: 0;">Notificación automática · Zigo Partner System · partners@travelzigo.com</p>
            </div>
          </div>
        </body>
        </html>
      `;

      const emailPromises = [
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'Zigo Partners <partners@travelzigo.com>',
            to: [email.trim().toLowerCase()],
            subject: '¡Bienvenido a Zigo! Tu solicitud de socio fue recibida',
            html: confirmationHtml,
          }),
        }),
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'Zigo Sistema <partners@travelzigo.com>',
            to: ['partners@travelzigo.com'],
            reply_to: email.trim().toLowerCase(),
            subject: `[Nuevo Socio] ${nombre} — ${empresa} (${tipo_servicio})`,
            html: internalHtml,
          }),
        }),
      ];

      const results = await Promise.allSettled(emailPromises);
      results.forEach((result, i) => {
        if (result.status === 'rejected') {
          console.error(`Email ${i === 0 ? 'confirmation' : 'internal'} failed:`, result.reason);
        }
      });
    } else {
      console.warn('RESEND_API_KEY not set — emails skipped. Data saved to DB.');
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Registration saved successfully', id: applicationId }),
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
