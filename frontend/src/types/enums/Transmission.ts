import type { EnumOption } from './index';

export type Transmission = 'manual' | 'automatic' | 'cvt' | 'dual_clutch' | 'amt';

export type TransmissionList = EnumOption<Transmission>;

export const transmissionList: TransmissionList[] = [
  { enum: 'manual', label: 'transmission.manual' },
  { enum: 'automatic', label: 'transmission.automatic' },
  { enum: 'cvt', label: 'transmission.cvt' },
  { enum: 'dual_clutch', label: 'transmission.dual_clutch' },
  { enum: 'amt', label: 'transmission.amt' },
];
