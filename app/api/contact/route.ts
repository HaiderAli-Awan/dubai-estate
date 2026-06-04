import { NextResponse } from 'next/server';
import { z } from 'zod';

// Run on the Edge runtime for low-latency global responses.
export const runtime = 'edge';

const LeadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.string().trim().email('Please enter a valid email.').max(120),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal('')),
  interest: z.string().trim().min(1, 'Please select an interest.').max(40),
  message: z.string().trim().min(10, 'Please add a few more details.').max(2000),
  property: z.string().trim().max(120).optional().or(z.literal('')),
  // Honeypot — must be empty. Bots fill it; humans never see it.
  company: z.string().max(0).optional().or(z.literal('')),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const parsed = LeadSchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    // Silently accept honeypot hits to avoid tipping off bots.
    if (fieldErrors.company) {
      return NextResponse.json({ message: 'Thank you.' }, { status: 200 });
    }
    return NextResponse.json(
      { message: 'Please check the highlighted fields.', fieldErrors },
      { status: 422 },
    );
  }

  const lead = parsed.data;

  // ── Delivery ────────────────────────────────────────────────
  // Swap this block for your provider (Resend / SendGrid / Postmark
  // / a CRM webhook). Secrets come from env vars, never the client.
  try {
    if (process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Marasi Estates <leads@marasi-estates.ae>',
          to: process.env.LEADS_TO_EMAIL,
          subject: `New enquiry — ${lead.interest}${lead.property ? ` · ${lead.property}` : ''}`,
          text:
            `Name: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || '—'}\n` +
            `Interest: ${lead.interest}\nProperty: ${lead.property || '—'}\n\n${lead.message}`,
        }),
      });
    } else {
      // Demo / local fallback: log server-side so nothing is lost.
      console.info('[lead] new enquiry', {
        ...lead,
        receivedAt: new Date().toISOString(),
      });
    }
  } catch (err) {
    console.error('[lead] delivery failed', err);
    return NextResponse.json(
      { message: 'We could not send your message right now. Please call us.' },
      { status: 502 },
    );
  }

  return NextResponse.json(
    { message: 'Thank you — our team will be in touch within one business day.' },
    { status: 200 },
  );
}
