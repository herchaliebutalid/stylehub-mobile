export interface ShopStaff {
  id: number;
  name: string;
  position: string | null;
  is_active: boolean;
  service_ids: number[];
}

export interface StaffFormData {
  name: string;
  position: string | null;
  is_active: boolean;
  service_ids: number[];
}

export interface StaffListResponse {
  success: boolean;

  data: {
    staff: ShopStaff[];
  };
}

export interface StaffMutationResponse {
  success: boolean;
  message: string;

  data: {
    staff: ShopStaff;
  };
}

export interface StaffDeleteResponse {
  success: boolean;
  message: string;
}