import { createResource } from './resource';

export interface Translate {
  id: number;
  alias: string;
  service: 'front' | 'back' | 'common';
  english: string;
  ukrainian: string;
  spain: string;
  french: string;
  german: string;
}

export const Translates = createResource<Translate, Omit<Translate, 'id'>>('/translates');
