import type { EnumOption } from './index';

export type DriveType = 'fwd' | 'rwd' | 'awd' | '4wd';
export type DriveTypeList = EnumOption<DriveType>;

export const driveTypeList: DriveTypeList[] = [
  { enum: 'fwd', label: 'drive_type.fwd' },
  { enum: 'rwd', label: 'drive_type.rwd' },
  { enum: 'awd', label: 'drive_type.awd' },
  { enum: '4wd', label: 'drive_type.4wd' },
];
