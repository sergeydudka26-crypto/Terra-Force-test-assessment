import type { EnumOption } from './index';

export type CarCondition = 'new' | 'used' | 'refurbished';
export type CarConditionList = EnumOption<CarCondition>;

export const carConditionList: CarConditionList[] = [
  { enum: 'new', label: 'car_condition.new' },
  { enum: 'used', label: 'car_condition.used' },
  { enum: 'refurbished', label: 'car_condition.refurbished' },
];
