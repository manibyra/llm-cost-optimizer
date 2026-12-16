
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

import { getReport, saveLead } from '@/lib/storage';
import { rateLimit, clientIp } from '@/lib/security';
import { generateReportPDF } from '@/lib/pdf-report';

export const runtime = 'nodejs';

const schema = z.object({
  reportId: z.string().uuid(),
  email: z.string().email(),
  company: z.string().optional(),
  role: z.string().optional(),
  spendRange: z.string().optional(),
  priceAlert: z.boolean().optional(),
});

export async function POST(req: Request) {
  if (!await rateLimit(`leads:${clientIp(req)}`, 5)) {
    return NextResponse.json(
      { error: 'Too many attempts. Please try again later.' },
      { status: 429 }
    );
  }

  try {
    const parsed = schema.safeParse(await req.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Enter valid report and email details.' },
        { status: 400 }
      );
    }

    const report = await getReport(parsed.data.reportId);

    if (!report) {
      return NextResponse.json(
        { error: 'Report not found.' },
        { status: 404 }
      );
    }

    await saveLead(parsed.data);

    const url =
      `${process.env.NEXT_PUBLIC_APP_URL ??
        new URL(req.url).origin}/report/${report.id}`;

    let emailSent = false;

    if (
      process.env.RESEND_API_KEY &&
      process.env.EMAIL_FROM
    ) {
      const resend = new Resend(
        process.env.RESEND_API_KEY
      );

      // Generate the PDF attachment
      const pdfBuffer = await generateReportPDF(report);

      const sent = await resend.emails.send({
        from: process.env.EMAIL_FROM,
        to: parsed.data.email,

        subject: parsed.data.priceAlert
          ? 'Meterline Price Alert Request'
          : 'Your Meterline Cost Optimization Report',

        html: `
          <div style="
            font-family:Arial,sans-serif;
            max-width:600px;
            margin:auto;
            padding:25px;
            border:1px solid #e2e8f0;
            border-radius:12px;
          ">

            <h1 style="color:#0f766e">
              METERLINE
            </h1>

            <h2>Your Cost Optimization Report</h2>

            <p>Hello,</p>

            <p>
              Thank you for using Meterline.
              Your LLM cost optimization report is ready.
            </p>

            <p>
              <strong>Current monthly cost:</strong>
              $${report.totals.current.toFixed(2)}
            </p>

            <p>
              <strong>Optimized monthly cost:</strong>
              $${report.totals.optimized.toFixed(2)}
            </p>

            <p>
              <strong>Monthly savings:</strong>
              $${report.totals.monthlySavings.toFixed(2)}
            </p>

            <p>
              <strong>Annual savings:</strong>
              $${report.totals.annualSavings.toFixed(2)}
            </p>

            <p>
              Your detailed PDF report is attached
              to this email.
            </p>

            ${parsed.data.priceAlert
              ? '<p>Your price-alert request has been recorded. Notifications are not active yet.</p>'
              : ''}

            <p style="margin:30px 0">
              <a href="${url}" style="
                background:#0f766e;
                color:white;
                padding:12px 20px;
                border-radius:8px;
                text-decoration:none;
              ">
                View Online Report
              </a>
            </p>

            <hr style="border:1px solid #e2e8f0">

            <p>Thanks and Regards,<br>Meterline Team</p>

          </div>
        `,

        attachments: [
          {
            filename: 'Meterline-Cost-Report.pdf',
            content: pdfBuffer,
          },
        ],
      });

      if (sent.error) {
        throw new Error(sent.error.message);
      }

      emailSent = true;
    }

    return NextResponse.json({
      ok: true,
      emailSent,
      url,

      message: emailSent
        ? parsed.data.priceAlert
          ? 'Price-alert request saved and PDF emailed. Notifications are not active yet.'
          : 'Report saved and PDF sent to your email.'
        : parsed.data.priceAlert
          ? 'Price-alert request saved. Email delivery is not configured yet.'
          : 'Report saved. Email delivery is not configured yet; copy your report link below.',
    });

  } catch (e) {
    return NextResponse.json(
      {
        error: e instanceof Error
          ? e.message
          : 'Could not save your details.',
      },
      { status: 500 }
    );
  }
}
