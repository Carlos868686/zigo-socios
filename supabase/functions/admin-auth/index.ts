import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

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

    const { email, password } = body as { email: string; password: string };

    // Validate credentials from env vars
    const ADMIN_EMAIL = Deno.env.get('ADMIN_EMAIL');
    const ADMIN_PASSWORD = Deno.env.get('ADMIN_PASSWORD');
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ error: 'Admin credentials not configured' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      // Delay to prevent brute force
      await new Promise((r) => setTimeout(r, 1500));
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Delete old OTPs for this email
    await supabase.from('admin_otp_tokens').delete().eq('email', email);

    // Save new OTP
    const { error: otpError } = await supabase.from('admin_otp_tokens').insert({
      email,
      token: otp,
      expires_at: expiresAt.toISOString(),
      used: false,
    });

    if (otpError) {
      console.error('OTP insert error:', otpError);
      return new Response(JSON.stringify({ error: 'Failed to generate OTP' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Send OTP via email
    if (RESEND_API_KEY) {
      const emailHtml = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="utf-8"></head>
        <body style="font-family: Arial, sans-serif; background: #f3f4f6; margin: 0; padding: 0;">
          <div style="max-width: 480px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; border: 1px solid #e5e7eb;">
            <div style="background: linear-gradient(135deg, #1c0a00, #3d2208); padding: 32px; text-align: center;">
              <h1 style="color: #f97316; margin: 0; font-size: 24px; font-weight: 800;">Zigo Admin</h1>
              <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 13px;">Código de verificación</p>
            </div>
            <div style="padding: 32px; text-align: center;">
              <p style="color: #374151; font-size: 14px; margin: 0 0 24px; line-height: 1.6;">
                Alguien intentó acceder al panel de administración de Zigo. Si fuiste tú, usa este código:
              </p>
              <div style="background: #faf9f7; border: 2px dashed #f97316; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                <span style="font-size: 40px; font-weight: 900; letter-spacing: 12px; color: #1c0a00; font-family: monospace;">${otp}</span>
              </div>
              <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                Este código expira en <strong>10 minutos</strong>.<br/>
                Si no fuiste tú, ignora este email.
              </p>
            </div>
            <div style="background: #f9fafb; padding: 16px 32px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="color: #9ca3af; font-size: 11px; margin: 0;">Zigo Admin · partners@travelzigo.com</p>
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
          from: 'Zigo Admin <partners@travelzigo.com>',
          to: [email],
          subject: `${otp} — Tu código de acceso a Zigo Admin`,
          html: emailHtml,
        }),
      });

      if (!resendRes.ok) {
        const err = await resendRes.text();
        console.error('Resend error:', err);
      }
    } else {
      // Log OTP to console if no email configured (dev mode)
      console.log(`[DEV] OTP for ${email}: ${otp}`);
    }

    return new Response(JSON.stringify({ success: true, message: 'OTP sent to your email' }), {
      status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('Unexpected error:', String(err));
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
