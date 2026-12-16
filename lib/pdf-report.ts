
import PDFDocument from 'pdfkit';
import type { Report } from './types';

export function generateReportPDF(
  report: Report
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 45,
      info: {
        Title: 'Meterline - LLM Cost Optimization Report',
        Author: 'Meterline',
      },
    });

    const chunks: Buffer[] = [];

    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const money = (value: number) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(value);

    const savingsPercentage =
      report.totals.current > 0
        ? (report.totals.monthlySavings /
            report.totals.current) * 100
        : 0;

    const heading = (title: string) => {
      doc.moveDown(0.8);
      doc.font('Helvetica-Bold')
        .fontSize(15)
        .fillColor('#0f766e')
        .text(title);

      doc.moveDown(0.4);
    };

    const field = (label: string, value: string) => {
      doc.font('Helvetica')
        .fontSize(11)
        .fillColor('#334155')
        .text(`${label}: ${value}`);
      doc.moveDown(0.3);
    };

    // Report header
    doc.font('Helvetica-Bold')
      .fontSize(30)
      .fillColor('#0f766e')
      .text('METERLINE');

    doc.fontSize(19)
      .fillColor('#0f172a')
      .text('LLM Cost Optimization Report');

    doc.moveDown();

    field('Report ID', report.id);
    field(
      'Generated on',
      new Date(report.createdAt).toLocaleDateString('en-IN')
    );

    doc.moveDown();

    doc.moveTo(45, doc.y)
      .lineTo(550, doc.y)
      .strokeColor('#cbd5e1')
      .stroke();

    // Cost summary
    heading('1. Cost Summary');

    field('Current monthly cost',
      money(report.totals.current));

    field('Optimized monthly cost',
      money(report.totals.optimized));

    field('Monthly savings',
      money(report.totals.monthlySavings));

    field('Annual savings',
      money(report.totals.annualSavings));

    doc.moveDown();

    doc.font('Helvetica-Bold')
      .fontSize(24)
      .fillColor('#15803d')
      .text(`${savingsPercentage.toFixed(2)}% Potential Savings`);

    // Workload analysis
    report.results.forEach((result, index) => {
      doc.addPage();

      heading(`2.${index + 1} Workload Analysis`);

      field('Workload name', result.workload.name);
      field('Provider', result.workload.provider);
      field('Current model', result.workload.modelId);

      field(
        'Monthly requests',
        result.workload.requests.toLocaleString()
      );

      field(
        'Input tokens per request',
        result.workload.inputTokens.toLocaleString()
      );

      field(
        'Output tokens per request',
        result.workload.outputTokens.toLocaleString()
      );

      field('Task type', result.workload.task);
      field('Quality requirement', result.workload.quality);

      field(
        'Repeated input',
        `${(result.workload.repeatedPrefix * 100).toFixed(0)}%`
      );

      field(
        'Batch eligible requests',
        `${(result.workload.batchShare * 100).toFixed(0)}%`
      );

      heading('Recommended Model');

      field('Model', result.recommended.name);
      field('Provider', result.recommended.provider);
      field('Quality tier', result.recommended.tier);
      field('Current cost', money(result.currentCost));
      field('Recommended model cost',
        money(result.recommendedCost));
      field('Optimized cost', money(result.optimizedCost));
      field('Monthly savings', money(result.savings));

      heading('Optimization Strategies');

      field('Prompt caching savings',
        money(result.cacheSaving));

      field('Batch processing savings',
        money(result.batchSaving));

      field('Smart routing savings',
        money(result.routingSaving));

      field('Committed capacity savings',
        money(result.commitSaving));

      heading('Recommendation');

      doc.font('Helvetica')
        .fontSize(11)
        .fillColor('#334155')
        .text(result.reason, {
          lineGap: 4,
        });

      heading('Alternative Models');

      result.options.forEach((model, i) => {
        field(
          `${i + 1}. ${model.name}`,
          `${model.provider} | ${model.tier}`
        );

        field(
          'Input price per million tokens',
          money(model.input)
        );

        field(
          'Output price per million tokens',
          money(model.output)
        );
      });
    });

    // Disclaimer
    heading('Important Note');

    doc.font('Helvetica')
      .fontSize(10)
      .fillColor('#64748b')
      .text(
        'This report provides estimated costs and potential ' +
        'savings based on the supplied workload and model ' +
        'pricing. Actual costs may vary depending on provider ' +
        'pricing, usage patterns and service agreements.'
      );

    doc.moveDown(2);

    doc.fontSize(10)
      .fillColor('#0f766e')
      .text('Generated by Meterline - LLM Cost Optimizer', {
        align: 'center',
      });

    doc.end();
  });
}
