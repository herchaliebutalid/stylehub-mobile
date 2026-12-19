import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

import StyleHubModal from '@/src/components/StyleHubModal';
import { COLORS } from '@/src/constants/colors';
import { RADII } from '@/src/constants/design';

import type { ShopOwnerAnalyticsData } from '@/src/types/shop-owner-analytics';

import { exportShopOwnerAnalyticsPdf } from '@/src/utils/shop-owner-report-pdf';

interface Props {
  analytics: ShopOwnerAnalyticsData;
  generatedAt: string | null;
  ownerName?: string | null;
  selectedDays: 7 | 30 | 90;
  disabled?: boolean;
}

type ReportDialog =
  | {
      kind: 'saved' | 'cancelled' | 'error';
      message: string;
    }
  | null;

export default function ShopOwnerReportExportCard({
  analytics,
  generatedAt,
  ownerName,
  selectedDays,
  disabled = false,
}: Props) {
  const [generating, setGenerating] = useState(false);
  const [reportDialog, setReportDialog] = useState<ReportDialog>(null);

  // Prevent downloading data from a previous reporting period.
  const isDisabled =
    disabled ||
    generating ||
    analytics.period.days !== selectedDays;

  async function generateReport() {
    if (isDisabled) {
      return;
    }

    setGenerating(true);

    try {
      const result = await exportShopOwnerAnalyticsPdf({
        analytics,
        generatedAt,
        ownerName,
      });

      if (result === 'saved') {
        setReportDialog({
          kind: 'saved',
          message: 'The PDF was saved to your selected folder.',
        });
      } else if (result === 'cancelled') {
        setReportDialog({
          kind: 'cancelled',
          message: 'Select a folder to save your PDF.',
        });
      }

      // On iOS, the system share sheet handles saving.
    } catch (error) {
      setReportDialog({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Please try again.',
      });
    } finally {
      setGenerating(false);
    }
  }

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Generate PDF report"
        accessibilityState={{
          disabled: isDisabled,
          busy: generating,
        }}
        disabled={isDisabled}
        onPress={() => void generateReport()}
        style={[
          styles.button,
          isDisabled && styles.disabled,
        ]}
      >
        {generating ? (
          <ActivityIndicator
            size="small"
            color={COLORS.navy}
          />
        ) : (
          <Ionicons
            name="download-outline"
            size={15}
            color={COLORS.navy}
          />
        )}

        <Text
          numberOfLines={1}
          style={styles.label}
        >
          {generating
            ? 'Generating...'
            : 'Generate report'}
        </Text>
      </TouchableOpacity>

      <StyleHubModal
        visible={reportDialog !== null}
        onClose={() => setReportDialog(null)}
        title={
          reportDialog?.kind === 'saved'
            ? 'Report saved'
            : reportDialog?.kind === 'cancelled'
              ? 'Save cancelled'
              : 'Could not generate report'
        }
        message={reportDialog?.message ?? ''}
        tone={
          reportDialog?.kind === 'saved'
            ? 'success'
            : reportDialog?.kind === 'cancelled'
              ? 'warning'
              : 'danger'
        }
        actions={[
          {
            label: 'Got it',
            variant: 'primary',
            onPress: () => setReportDialog(null),
          },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceSoft,
  },

  label: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.navy,
  },

  disabled: {
    opacity: 0.5,
  },
});