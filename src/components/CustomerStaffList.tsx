import { Ionicons } from '@expo/vector-icons';

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { COLORS } from '@/src/constants/colors';

import type {
    ShopStaff,
} from '@/src/types/staff';

interface Props {
  staff: ShopStaff[];

  serviceId?: number | null;

  availableStaffIds?: number[];

  timeSelected?: boolean;

  selectedId?: number | null;

  onSelect?: (staffId: number) => void;
}

export default function CustomerStaffList({
  staff,
  serviceId = null,
  availableStaffIds = [],
  timeSelected = false,
  selectedId = null,
  onSelect,
}: Props) {
  const isSelectionMode =
    typeof onSelect === 'function';

  if (staff.length === 0) {
    return (
      <View style={styles.emptyCard}>
        <Ionicons
          name="people-outline"
          size={30}
          color={COLORS.textMuted}
        />

        <Text style={styles.emptyTitle}>
          No staff available
        </Text>

        <Text style={styles.emptyText}>
          This shop has not added any staff members yet.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {staff.map((member) => {
        const canPerformService =
          serviceId !== null &&
          member.service_ids.includes(serviceId);

        const isAvailable =
          member.is_active &&
          canPerformService &&
          timeSelected &&
          availableStaffIds.includes(member.id);

        const isSelected =
          isSelectionMode &&
          isAvailable &&
          selectedId === member.id;

        const isDisabled =
          !isSelectionMode || !isAvailable;

        let statusLabel: string;

        let statusColor: string;

        if (!member.is_active) {
          statusLabel = 'Unavailable';

          statusColor = COLORS.danger;
        } else if (!isSelectionMode) {
          statusLabel = 'Active';

          statusColor = COLORS.success;
        } else if (serviceId === null) {
          statusLabel = 'Choose a service first';

          statusColor = COLORS.textMuted;
        } else if (!canPerformService) {
          statusLabel =
            'Not assigned to this service';

          statusColor = COLORS.textMuted;
        } else if (!timeSelected) {
          statusLabel = 'Choose a time first';

          statusColor = COLORS.textMuted;
        } else if (!isAvailable) {
          statusLabel =
            'Unavailable for this time';

          statusColor = COLORS.danger;
        } else {
          statusLabel = 'Available';

          statusColor = COLORS.success;
        }

        return (
          <TouchableOpacity
            key={member.id}
            activeOpacity={0.8}
            disabled={isDisabled}
            accessibilityRole={
              isSelectionMode
                ? 'radio'
                : undefined
            }
            accessibilityState={
              isSelectionMode
                ? {
                    checked: isSelected,
                    disabled: isDisabled,
                  }
                : undefined
            }
            onPress={() => {
              if (isAvailable) {
                onSelect?.(member.id);
              }
            }}
            style={[
              styles.card,

              isSelected &&
                styles.selectedCard,

              isSelectionMode &&
                !isAvailable &&
                styles.disabledCard,
            ]}
          >
            {/* STAFF AVATAR */}

            <View
              style={[
                styles.avatar,

                isSelected &&
                  styles.selectedAvatar,
              ]}
            >
              <Text
                style={[
                  styles.avatarText,

                  isSelected &&
                    styles.selectedAvatarText,
                ]}
              >
                {member.name
                  .charAt(0)
                  .toUpperCase()}
              </Text>
            </View>

            {/* STAFF INFORMATION */}

            <View style={styles.content}>
              <Text style={styles.name}>
                {member.name}
              </Text>

              <Text style={styles.position}>
                {member.position ||
                  'Staff member'}
              </Text>

              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        statusColor,
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.status,
                    { color: statusColor },
                  ]}
                >
                  {statusLabel}
                </Text>
              </View>
            </View>

            {/* SELECTION INDICATOR */}

            {isSelectionMode ? (
              <Ionicons
                name={
                  isSelected
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={24}
                color={
                  isSelected
                    ? COLORS.primary
                    : COLORS.textLight
                }
              />
            ) : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    gap: 10,
  },

  card: {
    minHeight: 90,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  selectedCard: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    backgroundColor: COLORS.accentSoft,
  },

  disabledCard: {
    backgroundColor: COLORS.surfaceSoft,
    opacity: 0.7,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accentSoft,
  },

  selectedAvatar: {
    backgroundColor: COLORS.primary,
  },

  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },

  selectedAvatarText: {
    color: COLORS.white,
  },

  content: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },

  position: {
    fontSize: 12,
    marginTop: 3,
    color: COLORS.textMuted,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  status: {
    fontSize: 11,
    fontWeight: '700',
  },

  emptyCard: {
    marginTop: 12,
    padding: 24,
    alignItems: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },

  emptyText: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    color: COLORS.textMuted,
  },
});