import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // CORS & Methods allowed
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type, zip, phone } = req.body;

  if (!phone) {
    return res.status(400).json({ error: 'Phone is required' });
  }

  try {
    const data = await resend.emails.send({
      from: 'Devis Express <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL || 'winaud.artisan@gmail.com', // Change on Vercel Dashboard
      subject: `🚨 Nouveau Lead : ${type} (${zip})`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #080808; color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #222; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%); padding: 30px 20px; text-align: center;">
            <p style="color: #000; margin: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; font-weight: 800;">Artisan Winaud Premium</p>
            <h1 style="color: #000; margin: 10px 0 0 0; font-size: 28px; font-weight: 900;">Nouveau Prospect 🚀</h1>
          </div>
          
          <!-- Body -->
          <div style="padding: 40px 30px;">
            <p style="color: #aaa; font-size: 16px; margin-top: 0; text-align: center;">Un prospect vient de compléter le simulateur de devis sur votre site web.</p>
            
            <table style="width: 100%; border-collapse: separate; border-spacing: 0; margin-top: 30px; background-color: #111; border-radius: 12px; overflow: hidden; border: 1px solid #222;">
              <tr>
                <td style="padding: 20px; border-bottom: 1px solid #222; color: #888; width: 40%;">Type de Besoin</td>
                <td style="padding: 20px; border-bottom: 1px solid #222; font-weight: bold; text-align: right; color: #fff;">${type}</td>
              </tr>
              <tr>
                <td style="padding: 20px; border-bottom: 1px solid #222; color: #888;">Code Postal</td>
                <td style="padding: 20px; border-bottom: 1px solid #222; font-weight: bold; text-align: right; color: #fff;">${zip}</td>
              </tr>
              <tr>
                <td style="padding: 20px; color: #888;">Numéro de Téléphone</td>
                <td style="padding: 20px; font-weight: bold; text-align: right; color: #fff; font-size: 18px;">
                  <a href="tel:${phone}" style="color: #D4AF37; text-decoration: none;">${phone}</a>
                </td>
              </tr>
            </table>
            
            <!-- Call to Action -->
            <div style="margin-top: 40px; text-align: center;">
              <a href="tel:${phone}" style="background: linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%); color: #000; padding: 18px 40px; text-decoration: none; font-weight: 900; font-size: 16px; border-radius: 50px; display: inline-block; text-transform: uppercase; letter-spacing: 1px;">📱 Appeler le client</a>
              <p style="color: #555; font-size: 12px; margin-top: 15px;">Appelez ce numéro dans les 15 prochaines minutes pour maximiser vos chances de conversion.</p>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background-color: #050505; padding: 20px; text-align: center; color: #444; font-size: 12px; border-top: 1px solid #111;">
            Cet e-mail a été généré automatiquement par votre machine à leads connectée à Google Ads.
          </div>
        </div>
      `,
    });

    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
