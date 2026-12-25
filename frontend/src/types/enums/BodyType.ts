import type { EnumOption } from './index';

export type BodyType =
  | 'sedan'
  | 'hatchback'
  | 'liftback'
  | 'wagon'
  | 'coupe'
  | 'convertible'
  | 'suv'
  | 'crossover'
  | 'minivan'
  | 'pickup'
  | 'van';

export type BodyTypeList = EnumOption<BodyType>;

export const bodyTypeList: BodyTypeList[] = [
  { enum: 'sedan', label: 'body_type.sedan' },
  { enum: 'hatchback', label: 'body_type.hatchback' },
  { enum: 'liftback', label: 'body_type.liftback' },
  { enum: 'wagon', label: 'body_type.wagon' },
  { enum: 'coupe', label: 'body_type.coupe' },
  { enum: 'convertible', label: 'body_type.convertible' },
  { enum: 'suv', label: 'body_type.suv' },
  { enum: 'crossover', label: 'body_type.crossover' },
  { enum: 'minivan', label: 'body_type.minivan' },
  { enum: 'pickup', label: 'body_type.pickup' },
  { enum: 'van', label: 'body_type.van' },
];
