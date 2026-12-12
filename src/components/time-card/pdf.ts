import { jsPDF } from "jspdf";
import autoTable, { applyPlugin } from "jspdf-autotable";
import { TimeCardData, CalculatedTimeCardPreview } from "./types";
import {
  formatDateReadable,
  formatTime12h,
  getWeekday,
  computeElapsedMinutes,
  formatMinutes,
  formatMoney,
} from "./utils";

try {
  applyPlugin(jsPDF);
} catch {
  // Ignore if already applied
}

export interface TimeCardPdfOptions {
  includePayDetails?: boolean;
  includeSignatures?: boolean;
  includeCredit?: boolean;
  paperSize?: "a4" | "letter";
}

/**
 * Generate PDF timesheet using jsPDF and jspdf-autotable.
 * Runs entirely on-device in the browser — no server upload.
 */
export function generateTimeCardPdf(
  data: TimeCardData,
  preview: CalculatedTimeCardPreview,
  optionsOrIncludePay: boolean | TimeCardPdfOptions = true,
  paperSizeFallback: "a4" | "letter" = "a4"
): jsPDF {
  const options: TimeCardPdfOptions =
    typeof optionsOrIncludePay === "boolean"
      ? {
          includePayDetails: optionsOrIncludePay,
          includeSignatures: Boolean(data.includeSignatures),
          includeCredit: Boolean(data.includeCredit),
          paperSize: paperSizeFallback,
        }
      : {
          includePayDetails:
            optionsOrIncludePay.includePayDetails ?? data.includePayDetails ?? true,
          includeSignatures:
            optionsOrIncludePay.includeSignatures ?? Boolean(data.includeSignatures),
          includeCredit:
            optionsOrIncludePay.includeCredit ?? Boolean(data.includeCredit),
          paperSize: optionsOrIncludePay.paperSize ?? paperSizeFallback,
        };

  const paperSize = options.paperSize || "a4";
  const includePay = Boolean(options.includePayDetails);
  const includeSigs = Boolean(options.includeSignatures);
  const includeCredit = Boolean(options.includeCredit);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: paperSize,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const colors: [number, number, number] = [28, 25, 23];
  const subColor: [number, number, number] = [120, 113, 108];
  const accentColor: [number, number, number] = [16, 149, 106];

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...colors);
  doc.text("TIME CARD / TIMESHEET", margin, y + 2);

  const metaRightX = pageWidth - margin;
  const metaBlockWidth = 95;
  const metaLabelX = metaRightX - metaBlockWidth;
  let metaY = y - 1;

  doc.setFontSize(8.5);

  const renderMetaRow = (label: string, value: string) => {
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...subColor);
    doc.text(label, metaLabelX, metaY);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...colors);

    const labelW = doc.getTextWidth(label);
    const valW = doc.getTextWidth(value);

    if (labelW + valW + 4 > metaBlockWidth) {
      metaY += 4;
      doc.text(value, metaRightX, metaY, { align: "right" });
      metaY += 4.5;
    } else {
      doc.text(value, metaRightX, metaY, { align: "right" });
      metaY += 4.5;
    }
  };

  if (data.workerName) {
    renderMetaRow("Worker", data.workerName);
  }

  if (data.clientName) {
    renderMetaRow("Client", data.clientName);
  }

  if (data.projectName) {
    renderMetaRow("Project", data.projectName);
  }

  if (data.payPeriodStartDate) {
    const periodText = data.payPeriodEndDate
      ? `${formatDateReadable(data.payPeriodStartDate)} – ${formatDateReadable(data.payPeriodEndDate)}`
      : formatDateReadable(data.payPeriodStartDate);
    renderMetaRow("Reporting Period", periodText);
  }

  if (includePay && data.hourlyRate > 0) {
    const rateLabel = data.rateType === "billing" ? "Billing Rate" : "Pay Rate";
    renderMetaRow(rateLabel, `${formatMoney(data.hourlyRate, data.currency)} / hr`);
  }

  y = Math.max(y + 8, metaY + 2);

  doc.setDrawColor(225, 222, 218);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 4.5;

  const tableRows: string[][] = (data.sessions || []).map((session) => {
    const elapsed = computeElapsedMinutes(session);
    const breakM = session.unpaidBreakMins || 0;
    const netM = Math.max(0, elapsed - breakM);
    const netHours = (netM / 60).toFixed(2);
    const weekday = getWeekday(session.date);
    const dateFormatted = formatDateReadable(session.date);

    return [
      weekday ? `${weekday}, ${dateFormatted}` : dateFormatted || "—",
      formatTime12h(session.startTime),
      formatTime12h(session.endTime) + (session.endsNextDay ? " (+1d)" : ""),
      breakM > 0 ? `${breakM}m` : "0m",
      `${formatMinutes(netM)} (${netHours}h)`,
      session.comment || "—",
    ];
  });

  const commentColWidth = contentWidth - (34 + 20 + 24 + 18 + 32);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [["Date", "Start", "End", "Break", "Worked Time", "Description / Task"]],
    body: tableRows,
    columnStyles: {
      0: { cellWidth: 34, fontStyle: "bold" },
      1: { cellWidth: 20, halign: "center" },
      2: { cellWidth: 24, halign: "center" },
      3: { cellWidth: 18, halign: "center" },
      4: { cellWidth: 32, halign: "right", fontStyle: "bold" },
      5: { cellWidth: commentColWidth, fontStyle: "normal" },
    },
    headStyles: {
      fillColor: colors,
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: "bold",
    },
    bodyStyles: {
      fontSize: 8,
      textColor: colors,
    },
    alternateRowStyles: {
      fillColor: [248, 247, 245],
    },
    theme: "striped",
    tableWidth: contentWidth,
    showHead: "everyPage",
    rowPageBreak: "avoid",
  });

  const lastTable = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  y = (lastTable ? lastTable.finalY : y) + 5;

  const totalsBlockHeight = includePay && data.hourlyRate > 0 ? 46 : 22;
  if (y + totalsBlockHeight > pageHeight - margin - (includeSigs ? 35 : 10)) {
    doc.addPage();
    y = margin;
  }

  const totalsBlockWidth = 115;
  const totalsLabelX = pageWidth - margin - totalsBlockWidth;
  const totalsValX = pageWidth - margin;

  const renderTotalRow = (
    label: string,
    value: string,
    options?: {
      isBold?: boolean;
      fontSize?: number;
      labelColor?: [number, number, number];
      valColor?: [number, number, number];
    }
  ) => {
    const isBold = options?.isBold ?? false;
    const fontSize = options?.fontSize ?? 8.5;
    const labelColor = options?.labelColor ?? (isBold ? colors : subColor);
    const valColor = options?.valColor ?? colors;

    doc.setFontSize(fontSize);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setTextColor(...labelColor);
    doc.text(label, totalsLabelX, y);

    doc.setTextColor(...valColor);
    const labelW = doc.getTextWidth(label);
    const valW = doc.getTextWidth(value);

    if (labelW + valW + 4 > totalsBlockWidth) {
      y += 4;
      doc.text(value, totalsValX, y, { align: "right" });
      y += 4.5;
    } else {
      doc.text(value, totalsValX, y, { align: "right" });
      y += 4.5;
    }
  };

  renderTotalRow(
    "Total Elapsed Time",
    `${formatMinutes(preview.totalElapsedMinutes)} (${preview.totalWorkedHours.toFixed(2)} hrs)`
  );

  renderTotalRow(
    "Total Unpaid Breaks",
    `${formatMinutes(preview.totalBreakMinutes)} (${preview.unpaidBreakHours.toFixed(2)} hrs)`
  );

  renderTotalRow(
    "Total Net Worked Time",
    `${formatMinutes(preview.totalWorkedMinutes)} (${preview.netWorkedHours.toFixed(2)} hrs billed)`,
    { isBold: true, valColor: accentColor }
  );

  if (includePay && data.hourlyRate > 0) {
    const isBilling = data.rateType === "billing";
    const regularHours = preview.netWorkedHours - preview.overtimeApplied;
    const regularLabel = isBilling
      ? `Regular Billing (${regularHours.toFixed(2)} hrs)`
      : `Regular Pay (${regularHours.toFixed(2)} hrs)`;
    const overtimeLabel = isBilling
      ? `Overtime Billing (${preview.overtimeApplied.toFixed(2)} hrs @ ${preview.overtimeMultiplier}x)`
      : `Overtime Pay (${preview.overtimeApplied.toFixed(2)} hrs @ ${preview.overtimeMultiplier}x)`;
    const totalPayLabel = isBilling
      ? "Total Estimated Client Billing"
      : "Total Estimated Gross Pay";

    doc.setDrawColor(220, 218, 214);
    doc.setLineWidth(0.3);
    doc.line(totalsLabelX, y, totalsValX, y);
    y += 4.5;

    renderTotalRow(regularLabel, formatMoney(preview.grossPay, data.currency));

    if (preview.overtimeApplied > 0) {
      renderTotalRow(
        overtimeLabel,
        `+ ${formatMoney(preview.overtimePay, data.currency)}`,
        { valColor: [190, 80, 20] }
      );
    }

    doc.setDrawColor(...accentColor);
    doc.setLineWidth(0.4);
    doc.line(totalsLabelX, y, totalsValX, y);
    y += 4.5;

    renderTotalRow(
      totalPayLabel,
      formatMoney(preview.totalPay, data.currency),
      { isBold: true, fontSize: 10, valColor: accentColor }
    );

    doc.setFontSize(7);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...subColor);
    const otRule =
      data.overtimeThreshold > 0 && data.overtimeMultiplier > 1
        ? `Overtime: ${data.overtimeMultiplier}x after ${data.overtimeThreshold.toFixed(1)} hrs/period.`
        : "Overtime: None / standard rate for all hours.";
    const taxNote = isBilling
      ? "Estimates exclude applicable sales taxes, client fees, and reimbursable expenses."
      : "Estimates represent gross earnings and exclude taxes, withholdings, and deductions.";
    const disclaimerLines = doc.splitTextToSize(`${otRule} ${taxNote}`, totalsBlockWidth);
    disclaimerLines.forEach((line: string) => {
      doc.text(line, totalsValX, y, { align: "right" });
      y += 3.2;
    });
    y += 2;
  }

  if (includeSigs) {
    if (y + 30 > pageHeight - margin - 10) {
      doc.addPage();
      y = margin;
    } else {
      y += 7;
    }

    const sigColWidth = contentWidth / 2 - 10;
    const sig1X = margin;
    const sig2X = margin + contentWidth / 2 + 10;

    doc.setFontSize(7.5);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...subColor);
    doc.text("WORKER / CONTRACTOR SIGNATURE", sig1X, y);
    doc.text("CLIENT / SUPERVISOR APPROVAL", sig2X, y);
    y += 11;

    doc.setDrawColor(180, 175, 170);
    doc.setLineWidth(0.3);
    doc.line(sig1X, y, sig1X + sigColWidth, y);
    doc.line(sig2X, y, sig2X + sigColWidth, y);
    y += 3.5;

    doc.setFontSize(7);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(130);
    doc.text("Signature & Date", sig1X, y);
    doc.text("Signature & Date", sig2X, y);
  }

  const pageCount = doc.getNumberOfPages();
  const footerY = pageHeight - 8;

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);

    if (includeCredit) {
      doc.setFontSize(7.5);
      doc.setTextColor(160);
      doc.setFont("helvetica", "normal");
      doc.text("Created with FreelanceCalc.app", margin, footerY, { align: "left" });
    }

    doc.setFontSize(7.5);
    doc.setTextColor(160);
    doc.setFont("helvetica", "italic");
    doc.text(
      `Timesheet — Page ${i} of ${pageCount}`,
      pageWidth - margin,
      footerY,
      { align: "right" }
    );
  }

  return doc;
}
