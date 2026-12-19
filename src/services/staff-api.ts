import { apiRequest } from '@/src/services/api';

import type {
    StaffDeleteResponse,
    StaffFormData,
    StaffListResponse,
    StaffMutationResponse,
} from '@/src/types/staff';

const STAFF_ENDPOINT = '/shop-owner/staff';

export async function getShopOwnerStaff(
  token: string,
): Promise<StaffListResponse> {
  return apiRequest<StaffListResponse>(
    STAFF_ENDPOINT,
    {
      token,
    },
  );
}

export async function createShopOwnerStaff(
  token: string,
  data: StaffFormData,
): Promise<StaffMutationResponse> {
  return apiRequest<StaffMutationResponse>(
    STAFF_ENDPOINT,
    {
      method: 'POST',
      token,
      body: data,
    },
  );
}

export async function updateShopOwnerStaff(
  token: string,
  staffId: number,
  data: StaffFormData,
): Promise<StaffMutationResponse> {
  return apiRequest<StaffMutationResponse>(
    `${STAFF_ENDPOINT}/${staffId}`,
    {
      method: 'PUT',
      token,
      body: data,
    },
  );
}

export async function deleteShopOwnerStaff(
  token: string,
  staffId: number,
): Promise<StaffDeleteResponse> {
  return apiRequest<StaffDeleteResponse>(
    `${STAFF_ENDPOINT}/${staffId}`,
    {
      method: 'DELETE',
      token,
    },
  );
}