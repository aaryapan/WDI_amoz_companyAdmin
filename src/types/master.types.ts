export type MasterModuleTab =
  | 'location'
  | 'gender'
  | 'turf-type'
  | 'car-brand'
  | 'transmission-type'
  | 'fuel-type'
  | 'delivery-status'
  | 'product-labels';

export interface MasterItem {
  id: string;
  name: string;
}

export interface Country {
  id: string;
  name: string;
  flagUrl: string;
}

export interface State extends MasterItem {}

export interface ProductLabel extends MasterItem {}

export interface ProductLabelImage {
  id: string;
  url: string;
  fileName: string;
}

