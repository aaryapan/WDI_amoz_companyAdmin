export interface Commission {
  id: string;
  fiveStarCommissionAmount: string;
  companyName: string;
  serviceName: string;
  commissionPercentage: string;
}

export interface CommissionFormData {
  companyName: string;
  fiveStarCommissionAmount: string;
  serviceName: string;
  commissionPercentage: string;
}

