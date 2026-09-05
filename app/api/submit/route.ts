import { NextRequest, NextResponse } from 'next/server';

// ─── Types ────────────────────────────────────────────────────────────────────

interface FounderPayload {
    role_type: 'founder';
    full_name: string;
    email: string;
    company_name: string;
    looking_for: number;
    institution_type_id: number;
    brief_note: string;
    // Pitch deck as base64 (optional — sent by client when a file is attached)
    pitch_deck_base64?: string;
    pitch_deck_filename?: string;
}

interface InvestorPayload {
    role_type: 'investor';
    full_name: string;
    email: string;
    institution_type_id: number;
    investment_mandate: string;
    capital?: number;
    experience_years?: number;
    investor_type_other?: string;
}

type SubmitPayload = FounderPayload | InvestorPayload;

// ─── Email helper ─────────────────────────────────────────────────────────────

async function sendEmail(payload: {
    to: string;
    subject: string;
    html_body: string;
    attachments?: { filename: string; content: string; encoding: string }[];
}) {
    const emailServiceUrl = process.env.EMAIL_SERVICE_URL;

    if (!emailServiceUrl) {
        throw new Error('EMAIL_SERVICE_URL is not configured');
    }

    console.log('[submit]:[EMAIL_SERVICE] - calling');

    const body: Record<string, unknown> = {
        to: payload.to,
        subject: payload.subject,
        html_body: payload.html_body,
    };

    if (payload.attachments?.length) {
        body.attachments = payload.attachments;
    }

    const response = await fetch(emailServiceUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Email service responded with ${response.status}: ${text}`);
    }
}

// ─── HTML builders ────────────────────────────────────────────────────────────

function buildFounderEmailHtml(data: FounderPayload): string {
    return `
    <h2>New Founder Application</h2>
    <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:600px">
      <tr><td><strong>Name</strong></td><td>${data.full_name}</td></tr>
      <tr><td><strong>Email</strong></td><td>${data.email}</td></tr>
      <tr><td><strong>Company</strong></td><td>${data.company_name}</td></tr>
      <tr><td><strong>Looking for (ID)</strong></td><td>${data.looking_for}</td></tr>
      <tr><td><strong>Brief Note</strong></td><td>${data.brief_note}</td></tr>
      <tr><td><strong>Pitch Deck</strong></td><td>${data.pitch_deck_filename ? `Attached (${data.pitch_deck_filename})` : 'Not provided'}</td></tr>
    </table>
  `;
}

function buildInvestorEmailHtml(data: InvestorPayload): string {
    return `
    <h2>New Investor Application</h2>
    <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:600px">
      <tr><td><strong>Name</strong></td><td>${data.full_name}</td></tr>
      <tr><td><strong>Email</strong></td><td>${data.email}</td></tr>
      <tr><td><strong>Institution Type ID</strong></td><td>${data.institution_type_id}</td></tr>
      <tr><td><strong>Investment Mandate</strong></td><td>${data.investment_mandate}</td></tr>
      ${data.capital != null ? `<tr><td><strong>Typical Check Size</strong></td><td>$${data.capital.toLocaleString()}</td></tr>` : ''}
      ${data.experience_years != null ? `<tr><td><strong>Experience (years)</strong></td><td>${data.experience_years}</td></tr>` : ''}
      ${data.investor_type_other ? `<tr><td><strong>Investor Type (other)</strong></td><td>${data.investor_type_other}</td></tr>` : ''}
    </table>
  `;
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
    try {
        const body: SubmitPayload = await req.json();

        // ── 1. Console log ──────────────────────────────────────────────────────
        console.log('[/api/submit] Received submission:');

        // ── 2. Basic validation ─────────────────────────────────────────────────
        if (!body.role_type || !body.full_name || !body.email) {
            return NextResponse.json(
                { error: 'Missing required fields: role_type, full_name, email' },
                { status: 400 }
            );
        }

        // ── 3. Send email ───────────────────────────────────────────────────────
        const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? 'demomvn@gmail.com';

        if (body.role_type === 'founder') {
            const attachments =
                body.pitch_deck_base64 && body.pitch_deck_filename
                    ? [
                        {
                            filename: body.pitch_deck_filename,
                            content: body.pitch_deck_base64,
                            encoding: 'base64',
                        },
                    ]
                    : undefined;

            await sendEmail({
                to: NOTIFY_EMAIL,
                subject: `New Founder Application — ${body.company_name}`,
                html_body: buildFounderEmailHtml(body),
                attachments,
            });
        } else if (body.role_type === 'investor') {
            await sendEmail({
                to: NOTIFY_EMAIL,
                subject: `New Investor Application — ${body.full_name}`,
                html_body: buildInvestorEmailHtml(body),
            });
        } else {
            return NextResponse.json({ error: 'Invalid role_type' }, { status: 400 });
        }

        return NextResponse.json({ message: 'Application received' }, { status: 200 });
    } catch (error) {
        console.error('[/api/submit] Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
