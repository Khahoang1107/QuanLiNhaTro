// Model: Update Request
export interface UpdateRequest {
  id: string;
  tenantId: string;
  tenantName: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  changes: UpdateChange[];
  note?: string;
  reviewDate?: string;
  reviewNote?: string;
}

export interface UpdateChange {
  field: string;
  oldValue: string;
  newValue: string;
}

export type UpdateRequestStatus = 'pending' | 'approved' | 'rejected';
