// Model: Contract
export interface Contract {
  id: string;
  tenantId: string;
  roomId: string;
  startDate: string;
  endDate: string;
  deposit: number;
  monthlyRent: number;
  terms: string;
  status: 'active' | 'expired' | 'terminated';
  signedDate: string;
}

export type ContractStatus = 'active' | 'expired' | 'terminated';
