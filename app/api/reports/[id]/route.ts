
import { NextResponse } from 'next/server';
import { getReport } from '@/lib/storage';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const report = await getReport(id);

    if (!report) {
      return NextResponse.json(
        { error: 'Report not found.' },
        { status: 404 }
      );
    }

    const { email, company, ...publicReport } = report;

    void email;
    void company;

    return NextResponse.json({ report: publicReport });

  } catch {
    return NextResponse.json(
      { error: 'Could not load report.' },
      { status: 500 }
    );
  }
}
