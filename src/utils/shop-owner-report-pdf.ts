import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';

import type {
    ShopOwnerAnalyticsData,
} from '@/src/types/shop-owner-analytics';

type ExportResult = 'saved' | 'shared' | 'cancelled';

interface ExportOptions {
  analytics: ShopOwnerAnalyticsData;
  generatedAt: string | null;
  ownerName?: string | null;
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const count = (value: number | null | undefined) =>
  Number(value ?? 0).toLocaleString('en-PH');

const pesos = (value: number | null | undefined) =>
  `PHP ${Number(value ?? 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const percentage = (value: number | null | undefined) =>
  value == null
    ? 'N/A'
    : `${Number(value).toFixed(2)}%`;

function displayDate(value: string): string {
  const date = new Date(`${value}T12:00:00+08:00`);

  return Number.isNaN(date.getTime())
    ? escapeHtml(value)
    : date.toLocaleDateString('en-PH', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'Asia/Manila',
      });
}

function displayTimestamp(value: string | null): string {
  const parsed = value ? new Date(value) : new Date();

  const date = Number.isNaN(parsed.getTime())
    ? new Date()
    : parsed;

  return date.toLocaleString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Manila',
  });
}

function tableRows(rows: [string, string][]): string {
  return rows
    .map(
      ([label, value]) => `
        <tr>
          <td>${escapeHtml(label)}</td>
          <td class="numeric">
            ${escapeHtml(value)}
          </td>
        </tr>
      `,
    )
    .join('');
}

function reportHtml({
  analytics,
  generatedAt,
  ownerName,
}: ExportOptions): string {
  const {
    period,
    summary,
    status_counts,
    performance,
    top_services,
    daily_trend,
  } = analytics;

  const serviceRows = top_services.length
    ? top_services
        .map(
          (item, index) => `
            <tr>
              <td>${index + 1}</td>

              <td>
                ${escapeHtml(item.service_name)}
              </td>

              <td class="numeric">
                ${count(item.total_bookings)}
              </td>

              <td class="numeric">
                ${count(item.completed_bookings)}
              </td>

              <td class="numeric">
                ${count(item.no_show_count)}
              </td>

              <td class="numeric">
                ${escapeHtml(pesos(item.completed_revenue))}
              </td>
            </tr>
          `,
        )
        .join('')
    : `
        <tr>
          <td colspan="6" class="empty">
            No service bookings found.
          </td>
        </tr>
      `;

  const trendRows = daily_trend.length
    ? daily_trend
        .map(
          (item) => `
            <tr>
              <td>
                ${displayDate(item.date)}
              </td>

              <td class="numeric">
                ${count(item.total_bookings)}
              </td>

              <td class="numeric">
                ${count(item.completed)}
              </td>

              <td class="numeric">
                ${count(item.no_show)}
              </td>

              <td class="numeric">
                ${count(item.cancelled)}
              </td>

              <td class="numeric">
                ${escapeHtml(pesos(item.completed_revenue))}
              </td>
            </tr>
          `,
        )
        .join('')
    : `
        <tr>
          <td colspan="6" class="empty">
            No booking activity for this period.
          </td>
        </tr>
      `;

  return `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1"
  />

  <title>StyleHub Shop Performance Report</title>

  <style>
    @page {
      size: A4 portrait;
      margin: 91px 42px 66px 42px;
    }

    * {
      box-sizing: border-box;
    }

    body {
      color: #000;
      background: #fff;
      font: 10px/1.48 Arial, Helvetica, sans-serif;
      margin: 0;
    }

    .page-header {
      position: fixed;
      top: -66px;
      left: 0;
      right: 0;
      height: 51px;
      border-bottom: 1px solid #000;
    }

    .page-header table {
      width: 100%;
      border-collapse: collapse;
    }

    .brand {
      font-size: 17px;
      line-height: 1.15;
      font-weight: bold;
    }

    .brand-sub {
      display: block;
      margin-top: 3px;
      font-size: 7.5px;
      letter-spacing: 1px;
    }

    .header-right {
      text-align: right;
      vertical-align: top;
      padding-top: 3px;
      font-size: 8px;
    }

    .header-right strong {
      display: block;
      font-size: 9px;
    }

    .page-footer {
      position: fixed;
      left: 0;
      right: 0;
      bottom: -43px;
      height: 24px;
      border-top: 1px solid #000;
      padding-top: 7px;
      font-size: 7.5px;
    }

    .eyebrow {
      font-size: 8px;
      font-weight: bold;
      letter-spacing: 1.3px;
      margin-bottom: 5px;
    }

    h1 {
      font-size: 18px;
      line-height: 1.25;
      margin: 0 0 4px;
    }

    h2 {
      font-size: 11px;
      margin: 17px 0 7px;
      border-bottom: 1px solid #000;
      padding-bottom: 5px;
      page-break-after: avoid;
    }

    .subtitle {
      font-size: 9px;
      margin: 0 0 13px;
    }

    .meta {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 14px;
      border: 1px solid #000;
    }

    .meta td {
      width: 50%;
      vertical-align: top;
      padding: 8px 11px;
      border: 1px solid #000;
    }

    .meta-label {
      display: block;
      font-size: 7.5px;
      text-transform: uppercase;
      margin-bottom: 3px;
    }

    .meta-value {
      display: block;
      font-size: 9px;
      font-weight: bold;
    }

    .meta-detail {
      display: block;
      margin-top: 2px;
      font-size: 8px;
    }

    .prose {
      margin: 0 0 9px;
      line-height: 1.6;
    }

    .hint {
      margin: 3px 0 8px;
      font-size: 7.7px;
    }

    .kpi-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 6px 0;
      margin: 0 -6px 11px;
    }

    .kpi-table td {
      width: 25%;
      border: 1px solid #000;
      padding: 10px 9px;
      vertical-align: top;
    }

    .kpi-label {
      display: block;
      font-size: 7.7px;
    }

    .kpi-value {
      display: block;
      font-size: 16px;
      font-weight: bold;
      margin-top: 3px;
    }

    .summary-note {
      border: 1px solid #000;
      padding: 8px 10px;
      margin: 8px 0 12px;
    }

    table.data {
      width: 100%;
      border-collapse: collapse;
      margin: 5px 0 12px;
    }

    table.data th,
    table.data td {
      border: 1px solid #000;
      padding: 6px 8px;
      vertical-align: top;
      font-size: 8.2px;
    }

    table.data th {
      font-size: 8px;
      font-weight: bold;
      background: #fff;
      text-align: left;
      padding: 7px 8px;
    }

    table.data .numeric {
      text-align: right;
      white-space: nowrap;
    }

    table.data .total td {
      font-weight: bold;
      border-top: 1px solid #000;
    }

    .empty {
      text-align: center;
    }

    tr {
      page-break-inside: avoid;
    }

    thead {
      display: table-header-group;
    }

    .keep {
      page-break-inside: avoid;
    }

    .closing {
      padding-top: 8px;
      margin-top: 12px;
      border-top: 1px solid #000;
      font-size: 8px;
    }
  </style>
</head>

<body>

  <!-- HEADER -->

  <div class="page-header">
    <table>
      <tr>
        <td>
          <span class="brand">
            StyleHub
          </span>

          <span class="brand-sub">
            SHOP ANALYTICS AND REPORTING
          </span>
        </td>

        <td class="header-right">
          <strong>
            PERFORMANCE REPORT
          </strong>

          Internal management document
        </td>
      </tr>
    </table>
  </div>

  <!-- FOOTER -->

  <div class="page-footer">
    StyleHub |
    System-generated shop performance report |
    Confidential - authorized shop owner only
  </div>

  <!-- TITLE -->

  <div class="eyebrow">
    REPORTING AND PERFORMANCE
  </div>

  <h1>
    Shop Performance Report
  </h1>

  <p class="subtitle">
    Operational statistics, service performance,
    attendance and revenue
  </p>

  <!-- REPORT INFORMATION -->

  <table class="meta">
    <tr>
      <td>
        <span class="meta-label">
          Reporting period
        </span>

        <span class="meta-value">
          Last ${period.days} days
        </span>

        <span class="meta-detail">
          ${displayDate(period.date_from)}
          to
          ${displayDate(period.date_to)}
        </span>
      </td>

      <td>
        <span class="meta-label">
          Report generated
        </span>

        <span class="meta-value">
          ${escapeHtml(displayTimestamp(generatedAt))} (PHT)
        </span>
      </td>
    </tr>

    <tr>
      <td>
        <span class="meta-label">
          Prepared for
        </span>

        <span class="meta-value">
          ${escapeHtml(ownerName || 'Shop Owner')}
        </span>
      </td>

      <td>
        <span class="meta-label">
          Document classification
        </span>

        <span class="meta-value">
          Internal / Shop Owner Access
        </span>
      </td>
    </tr>
  </table>

  <!-- EXECUTIVE SUMMARY -->

  <section class="keep">

    <h2>
      01 &nbsp; Executive Summary
    </h2>

    <p class="prose">
      ${
        summary.total_bookings > 0
          ? `
            During the selected reporting period,
            the shop recorded
            <strong>
              ${count(summary.total_bookings)}
            </strong>
            appointments, including
            <strong>
              ${count(status_counts.completed)}
            </strong>
            completed bookings and
            <strong>
              ${count(status_counts.no_show)}
            </strong>
            no-shows.

            Completed appointment revenue totaled
            <strong>
              ${escapeHtml(pesos(summary.completed_revenue))}
            </strong>.
          `
          : `
            No appointments were recorded for the
            selected reporting period.

            The remaining sections show available
            shop statistics.
          `
      }
    </p>

    <table class="kpi-table">
      <tr>
        <td>
          <span class="kpi-label">
            Total appointments
          </span>

          <span class="kpi-value">
            ${count(summary.total_bookings)}
          </span>
        </td>

        <td>
          <span class="kpi-label">
            Completed bookings
          </span>

          <span class="kpi-value">
            ${count(status_counts.completed)}
          </span>
        </td>

        <td>
          <span class="kpi-label">
            No-show rate
          </span>

          <span class="kpi-value">
            ${percentage(performance.no_show_rate)}
          </span>
        </td>

        <td>
          <span class="kpi-label">
            Customer reviews
          </span>

          <span class="kpi-value">
            ${count(summary.review_count)}
          </span>
        </td>
      </tr>
    </table>

    <div class="summary-note">
      <strong>
        Revenue summary:
      </strong>

      ${escapeHtml(pesos(summary.completed_revenue))}
      from completed appointments.

      Pending, cancelled, declined and no-show
      appointments are excluded from completed revenue.
    </div>

  </section>

  <!-- APPOINTMENT ACTIVITY -->

  <h2>
    02 &nbsp; Appointment Activity
  </h2>

  <p class="hint">
    Counts use the scheduled appointment date
    within the selected reporting period.
  </p>

  <table class="data">
    <thead>
      <tr>
        <th>
          Appointment status
        </th>

        <th class="numeric">
          Count
        </th>
      </tr>
    </thead>

    <tbody>
      ${tableRows([
        ['Pending', count(status_counts.pending)],
        ['Confirmed', count(status_counts.confirmed)],
        ['Completed', count(status_counts.completed)],
        ['No-show', count(status_counts.no_show)],
        ['Cancelled', count(status_counts.cancelled)],
        ['Declined', count(status_counts.declined)],
      ])}

      <tr class="total">
        <td>
          Total appointments
        </td>

        <td class="numeric">
          ${count(summary.total_bookings)}
        </td>
      </tr>
    </tbody>
  </table>

  <table class="data">
    <thead>
      <tr>
        <th>
          Unique participation
        </th>

        <th class="numeric">
          Count
        </th>
      </tr>
    </thead>

    <tbody>
      ${tableRows([
        [
          'Customers with appointments',
          count(summary.unique_customers),
        ],
      ])}
    </tbody>
  </table>

  <!-- ATTENDANCE AND BOOKING OUTCOMES -->

  <h2>
    03 &nbsp; Attendance and Booking Outcomes
  </h2>

  <table class="data">
    <thead>
      <tr>
        <th>
          Indicator
        </th>

        <th class="numeric">
          Value
        </th>
      </tr>
    </thead>

    <tbody>
      ${tableRows([
        [
          'Attendance outcomes (completed + no-show)',
          count(performance.attendance_outcomes),
        ],
        [
          'Completion rate',
          percentage(performance.completion_rate),
        ],
        [
          'No-show rate',
          percentage(performance.no_show_rate),
        ],
        [
          'Cancellation rate',
          percentage(performance.cancellation_rate),
        ],
        [
          'Decline rate',
          percentage(performance.decline_rate),
        ],
      ])}
    </tbody>
  </table>

  <!-- REVENUE AND FEEDBACK -->

  <h2>
    04 &nbsp; Revenue and Customer Feedback
  </h2>

  <table class="data">
    <thead>
      <tr>
        <th>
          Indicator
        </th>

        <th class="numeric">
          Value
        </th>
      </tr>
    </thead>

    <tbody>
      ${tableRows([
        [
          'Revenue from completed appointments',
          pesos(summary.completed_revenue),
        ],
        [
          'Average rating',
          summary.average_rating == null
            ? 'N/A'
            : `${summary.average_rating.toFixed(2)} / 5`,
        ],
        [
          'Customer reviews',
          count(summary.review_count),
        ],
      ])}
    </tbody>
  </table>

  <!-- TOP SERVICES -->

  <h2>
    05 &nbsp; Top Services
  </h2>

  <p class="hint">
    Services are ranked by appointment volume
    during the selected reporting period.
  </p>

  <table class="data">
    <thead>
      <tr>
        <th>#</th>

        <th>
          Service
        </th>

        <th class="numeric">
          Bookings
        </th>

        <th class="numeric">
          Completed
        </th>

        <th class="numeric">
          No-show
        </th>

        <th class="numeric">
          Revenue
        </th>
      </tr>
    </thead>

    <tbody>
      ${serviceRows}
    </tbody>
  </table>

  <!-- DAILY APPOINTMENT ACTIVITY -->

  <h2>
    06 &nbsp; Daily Appointment Activity
  </h2>

  <p class="hint">
    This section covers the full
    ${period.days}-day reporting period.
  </p>

  <table class="data">
    <thead>
      <tr>
        <th>
          Date
        </th>

        <th class="numeric">
          Bookings
        </th>

        <th class="numeric">
          Completed
        </th>

        <th class="numeric">
          No-show
        </th>

        <th class="numeric">
          Cancelled
        </th>

        <th class="numeric">
          Revenue
        </th>
      </tr>
    </thead>

    <tbody>
      ${trendRows}
    </tbody>
  </table>

  <!-- CLOSING NOTE -->

  <p class="closing">
    This document was generated automatically from
    StyleHub shop analytics.

    All statistics are limited to the selected
    reporting period.

    Revenue is based on completed appointments only.
  </p>

</body>
</html>
`;
}

export async function exportShopOwnerAnalyticsPdf(
  options: ExportOptions,
): Promise<ExportResult> {
  // Use the actual time when the PDF is generated.
  const html = reportHtml({
    ...options,
    generatedAt: new Date().toISOString(),
  });

  const time = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .slice(0, 15);

  const baseName =
    `StyleHub_Shop_Report_` +
    `${options.analytics.period.date_from}_to_` +
    `${options.analytics.period.date_to}_${time}`;

  const result = await Print.printToFileAsync({
    html,
    width: 595,
    height: 842,
    base64: Platform.OS === 'android',
  });

  // ANDROID: SAVE THE PDF TO A USER-SELECTED FOLDER

  if (Platform.OS === 'android') {
    const permission =
      await FileSystem.StorageAccessFramework
        .requestDirectoryPermissionsAsync();

    if (!permission.granted) {
      return 'cancelled';
    }

    const base64 =
      result.base64 ??
      (await FileSystem.readAsStringAsync(result.uri, {
        encoding: FileSystem.EncodingType.Base64,
      }));

    const destination =
      await FileSystem.StorageAccessFramework.createFileAsync(
        permission.directoryUri,
        baseName,
        'application/pdf',
      );

    try {
      await FileSystem.writeAsStringAsync(
        destination,
        base64,
        {
          encoding: FileSystem.EncodingType.Base64,
        },
      );
    } catch (error) {
      await FileSystem.deleteAsync(destination, {
        idempotent: true,
      }).catch(() => undefined);

      throw error;
    }

    return 'saved';
  }

  // IOS: USE THE SYSTEM SHARE/SAVE SHEET

  if (!(await Sharing.isAvailableAsync())) {
    throw new Error(
      'Saving PDFs is not available on this device.',
    );
  }

  const permanentUri =
    `${FileSystem.documentDirectory}${baseName}.pdf`;

  await FileSystem.copyAsync({
    from: result.uri,
    to: permanentUri,
  });

  await Sharing.shareAsync(permanentUri, {
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
    dialogTitle: 'Save or share StyleHub report',
  });

  return 'shared';
}