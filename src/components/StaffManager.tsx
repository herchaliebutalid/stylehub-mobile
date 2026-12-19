import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';

import {
    useCallback,
    useRef,
    useState,
} from 'react';

import {
    ActivityIndicator,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { COLORS } from '@/src/constants/colors';

import {
    createShopOwnerStaff,
    deleteShopOwnerStaff,
    getShopOwnerStaff,
    updateShopOwnerStaff,
} from '@/src/services/staff-api';

import type {
    ShopStaff,
    StaffFormData,
} from '@/src/types/staff';

import type {
    ShopOwnerService,
} from '@/src/types/shop-owner';

interface Props {
  token: string | null;
  services: ShopOwnerService[];
}

function errorText(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}

export default function StaffManager({
  token,
  services,
}: Props) {
  const [staff, setStaff] =
    useState<ShopStaff[]>([]);

  const [showForm, setShowForm] =
    useState(false);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [removeId, setRemoveId] =
    useState<number | null>(null);

  const [name, setName] =
    useState('');

  const [position, setPosition] =
    useState('');

  const [isActive, setIsActive] =
    useState(true);

  const [serviceIds, setServiceIds] =
    useState<number[]>([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isSaving, setIsSaving] =
    useState(false);

  const [error, setError] =
    useState('');

  const [success, setSuccess] =
    useState('');

  const busyRef = useRef(false);

  const requestSequence = useRef(0);

  /*
  |--------------------------------------------------------------------------
  | Load Staff
  |--------------------------------------------------------------------------
  */

  const loadStaff = useCallback(async () => {
    const requestId =
      ++requestSequence.current;

    if (!token) {
      setStaff([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response =
        await getShopOwnerStaff(token);

      if (
        requestId === requestSequence.current
      ) {
        setStaff(response.data.staff);
      }
    } catch (err) {
      if (
        requestId === requestSequence.current
      ) {
        setError(errorText(err));
      }
    } finally {
      if (
        requestId === requestSequence.current
      ) {
        setIsLoading(false);
      }
    }
  }, [token]);

  useFocusEffect(
    useCallback(() => {
      void loadStaff();

      return () => {
        requestSequence.current += 1;
      };
    }, [loadStaff]),
  );

  /*
  |--------------------------------------------------------------------------
  | Form Management
  |--------------------------------------------------------------------------
  */

  function resetForm(): void {
    setEditingId(null);
    setName('');
    setPosition('');
    setIsActive(true);
    setServiceIds([]);
    setShowForm(false);
  }

  function openAddForm(): void {
    if (busyRef.current) {
      return;
    }

    resetForm();

    setError('');
    setSuccess('');
    setRemoveId(null);
    setShowForm(true);
  }

  function openEditForm(
    member: ShopStaff,
  ): void {
    if (busyRef.current) {
      return;
    }

    setError('');
    setSuccess('');
    setRemoveId(null);

    setEditingId(member.id);
    setName(member.name);
    setPosition(member.position ?? '');
    setIsActive(member.is_active);

    setServiceIds(
      member.service_ids.filter(
        (id) =>
          services.some(
            (service) => service.id === id,
          ),
      ),
    );

    setShowForm(true);
  }

  function toggleService(
    serviceId: number,
  ): void {
    setServiceIds((previous) =>
      previous.includes(serviceId)
        ? previous.filter(
            (id) => id !== serviceId,
          )
        : [...previous, serviceId],
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Save Staff
  |--------------------------------------------------------------------------
  */

  async function handleSave(): Promise<void> {
    if (!token || busyRef.current) {
      return;
    }

    setError('');
    setSuccess('');

    const cleanName = name.trim();

    const validServiceIds =
      serviceIds.filter(
        (id) =>
          services.some(
            (service) => service.id === id,
          ),
      );

    if (!cleanName) {
      setError(
        'Please enter the staff member name.',
      );
      return;
    }

    if (validServiceIds.length === 0) {
      setError(
        'Please assign at least one service.',
      );
      return;
    }

    const payload: StaffFormData = {
      name: cleanName,

      position:
        position.trim() || null,

      is_active: isActive,

      service_ids: validServiceIds,
    };

    busyRef.current = true;
    setIsSaving(true);

    try {
      const response =
        editingId !== null
          ? await updateShopOwnerStaff(
              token,
              editingId,
              payload,
            )
          : await createShopOwnerStaff(
              token,
              payload,
            );

      setSuccess(response.message);

      resetForm();

      await loadStaff();
    } catch (err) {
      setError(errorText(err));
    } finally {
      busyRef.current = false;
      setIsSaving(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Remove Staff
  |--------------------------------------------------------------------------
  */

  async function handleRemove(
    staffId: number,
  ): Promise<void> {
    if (!token || busyRef.current) {
      return;
    }

    busyRef.current = true;

    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const response =
        await deleteShopOwnerStaff(
          token,
          staffId,
        );

      setSuccess(response.message);
      setRemoveId(null);

      if (editingId === staffId) {
        resetForm();
      }

      await loadStaff();
    } catch (err) {
      setError(errorText(err));
    } finally {
      busyRef.current = false;
      setIsSaving(false);
    }
  }

  if (!token) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* ADD STAFF SHORTCUT */}

      <TouchableOpacity
        style={styles.actionCard}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Add staff"
        onPress={openAddForm}
        disabled={isSaving}
      >
        <View style={styles.actionIcon}>
          <Ionicons
            name="person-add-outline"
            size={22}
            color={COLORS.navy}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.actionTitle}>
            Add staff
          </Text>

          <Text style={styles.caption}>
            Add employees and assign their services.
          </Text>
        </View>

        <View style={styles.arrowButton}>
          <Ionicons
            name="arrow-forward"
            size={18}
            color={COLORS.white}
          />
        </View>
      </TouchableOpacity>

      {/* MESSAGES */}

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>
            {error}
          </Text>
        </View>
      ) : null}

      {success ? (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            {success}
          </Text>
        </View>
      ) : null}

      {/* ADD / EDIT FORM */}

      {showForm ? (
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            {editingId !== null
              ? 'Edit staff member'
              : 'Add new staff member'}
          </Text>

          <Text style={styles.label}>
            Staff name *
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter staff name"
            placeholderTextColor={COLORS.textLight}
            value={name}
            onChangeText={setName}
            maxLength={120}
            editable={!isSaving}
          />

          <Text style={styles.label}>
            Position / specialization
          </Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Senior Hairstylist"
            placeholderTextColor={COLORS.textLight}
            value={position}
            onChangeText={setPosition}
            maxLength={100}
            editable={!isSaving}
          />

          <Text style={styles.label}>
            Assigned services *
          </Text>

          <Text style={styles.caption}>
            Select all services this employee
            is qualified to perform.
          </Text>

          {services.length === 0 ? (
            <Text style={styles.errorText}>
              Create a service before adding staff.
            </Text>
          ) : (
            services.map((service) => {
              const selected =
                serviceIds.includes(service.id);

              return (
                <TouchableOpacity
                  key={service.id}
                  disabled={isSaving}
                  accessibilityRole="checkbox"
                  accessibilityState={{
                    checked: selected,
                  }}
                  style={[
                    styles.serviceOption,
                    selected &&
                      styles.serviceSelected,
                  ]}
                  onPress={() =>
                    toggleService(service.id)
                  }
                >
                  <Ionicons
                    name={
                      selected
                        ? 'checkbox'
                        : 'square-outline'
                    }
                    size={22}
                    color={
                      selected
                        ? COLORS.primary
                        : COLORS.textLight
                    }
                  />

                  <View style={styles.flex}>
                    <Text style={styles.bodyText}>
                      {service.name}
                    </Text>

                    {!service.is_active ? (
                      <Text style={styles.caption}>
                        Inactive service
                      </Text>
                    ) : null}
                  </View>
                </TouchableOpacity>
              );
            })
          )}

          {/* AVAILABILITY SWITCH */}

          <View style={styles.switchRow}>
            <View style={styles.flex}>
              <Text style={styles.bodyText}>
                Available for booking
              </Text>

              <Text style={styles.caption}>
                Turn off to stop new appointments.
              </Text>
            </View>

            <Switch
              value={isActive}
              onValueChange={setIsActive}
              disabled={isSaving}
              trackColor={{
                false: COLORS.border,
                true: COLORS.green,
              }}
            />
          </View>

          {/* FORM ACTIONS */}

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.secondaryButton,
              ]}
              disabled={isSaving}
              onPress={resetForm}
            >
              <Text style={styles.secondaryText}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.primaryButton,
                isSaving && styles.disabled,
              ]}
              disabled={isSaving}
              onPress={() => void handleSave()}
            >
              {isSaving ? (
                <ActivityIndicator
                  color={COLORS.white}
                />
              ) : (
                <Text style={styles.primaryText}>
                  {editingId !== null
                    ? 'Save changes'
                    : 'Add staff'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* STAFF LIST HEADER */}

      <View style={styles.listHeader}>
        <View style={styles.flex}>
          <Text style={styles.sectionTitle}>
            Manage staff
          </Text>

          <Text style={styles.caption}>
            {staff.length} staff member(s)
          </Text>
        </View>

        <TouchableOpacity
          accessibilityLabel="Refresh staff"
          disabled={isLoading || isSaving}
          onPress={() => void loadStaff()}
        >
          <Ionicons
            name="refresh-outline"
            size={22}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {/* STAFF LIST */}

      {isLoading ? (
        <View style={styles.emptyCard}>
          <ActivityIndicator
            color={COLORS.primary}
          />
        </View>
      ) : staff.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons
            name="people-outline"
            size={32}
            color={COLORS.textMuted}
          />

          <Text style={styles.actionTitle}>
            No staff members yet
          </Text>

          <Text style={styles.emptyText}>
            Add staff so customers can select
            their preferred employee.
          </Text>
        </View>
      ) : (
        staff.map((member) => (
          <View
            key={member.id}
            style={styles.staffCard}
          >
            <View style={styles.staffHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {member.name
                    .charAt(0)
                    .toUpperCase()}
                </Text>
              </View>

              <View style={styles.flex}>
                <Text style={styles.actionTitle}>
                  {member.name}
                </Text>

                <Text style={styles.caption}>
                  {member.position ||
                    'Staff member'}
                </Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      member.is_active
                        ? COLORS.successSoft
                        : COLORS.dangerSoft,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: member.is_active
                        ? COLORS.success
                        : COLORS.danger,
                    },
                  ]}
                >
                  {member.is_active
                    ? 'Active'
                    : 'Unavailable'}
                </Text>
              </View>
            </View>

            <Text style={styles.label}>
              Assigned services
            </Text>

            <View style={styles.chipContainer}>
              {member.service_ids.length > 0 ? (
                member.service_ids.map((id) => (
                  <View
                    key={id}
                    style={styles.chip}
                  >
                    <Text style={styles.caption}>
                      {services.find(
                        (service) =>
                          service.id === id,
                      )?.name ??
                        'Unknown service'}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.caption}>
                  No assigned services
                </Text>
              )}
            </View>

            {removeId === member.id ? (
              <View style={styles.confirmBox}>
                <Text style={styles.errorText}>
                  Remove {member.name}?
                  Existing appointment history
                  will be preserved.
                </Text>

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={[
                      styles.button,
                      styles.secondaryButton,
                    ]}
                    disabled={isSaving}
                    onPress={() =>
                      setRemoveId(null)
                    }
                  >
                    <Text style={styles.secondaryText}>
                      Cancel
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.button,
                      styles.removeButton,
                    ]}
                    disabled={isSaving}
                    onPress={() =>
                      void handleRemove(member.id)
                    }
                  >
                    <Text style={styles.primaryText}>
                      Confirm remove
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.secondaryButton,
                  ]}
                  disabled={isSaving}
                  onPress={() =>
                    openEditForm(member)
                  }
                >
                  <Ionicons
                    name="create-outline"
                    size={17}
                    color={COLORS.primary}
                  />

                  <Text style={styles.secondaryText}>
                    Edit
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.removeOutline,
                  ]}
                  disabled={isSaving}
                  onPress={() =>
                    setRemoveId(member.id)
                  }
                >
                  <Ionicons
                    name="trash-outline"
                    size={17}
                    color={COLORS.danger}
                  />

                  <Text style={styles.errorText}>
                    Remove
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    gap: 12,
  },

  flex: {
    flex: 1,
    minWidth: 0,
  },

  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },

  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accentSoft,
  },

  arrowButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },

  actionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },

  caption: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textMuted,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
  },

  formCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  label: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },

  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceSoft,
    color: COLORS.text,
    fontSize: 14,
  },

  serviceOption: {
    marginTop: 8,
    minHeight: 46,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  serviceSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.accentSoft,
  },

  bodyText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },

  switchRow: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  buttonRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 10,
  },

  button: {
    flex: 1,
    minHeight: 43,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 12,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceSoft,
  },

  primaryText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },

  secondaryText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },

  disabled: {
    opacity: 0.55,
  },

  listHeader: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  staffCard: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  staffHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accentSoft,
  },

  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceSoft,
  },

  errorBox: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: COLORS.dangerSoft,
  },

  errorText: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.danger,
    fontWeight: '600',
  },

  successBox: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: COLORS.successSoft,
  },

  successText: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.success,
  },

  removeOutline: {
    borderWidth: 1,
    borderColor: COLORS.dangerSoft,
    backgroundColor: COLORS.dangerSoft,
  },

  removeButton: {
    backgroundColor: COLORS.danger,
  },

  confirmBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: COLORS.dangerSoft,
  },

  emptyCard: {
    padding: 24,
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  emptyText: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
});