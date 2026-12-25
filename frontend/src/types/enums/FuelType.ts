import type { EnumOption } from './index';

export type FuelType = 'petrol' | 'diesel' | 'hybrid' | 'plug_in_hybrid' | 'electric' | 'lpg';

export type FuelTypeList = EnumOption<FuelType>;

export const fuelTypeList: FuelTypeList[] = [
  { enum: 'petrol', label: 'fuel_type.petrol' },
  { enum: 'diesel', label: 'fuel_type.diesel' },
  { enum: 'hybrid', label: 'fuel_type.hybrid' },
  { enum: 'plug_in_hybrid', label: 'fuel_type.plug_in_hybrid' },
  { enum: 'electric', label: 'fuel_type.electric' },
  { enum: 'lpg', label: 'fuel_type.lpg' },
];
