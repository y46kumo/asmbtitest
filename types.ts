
export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  positive: boolean; // true if 'Agree' points to the first letter (E, S, T, J)
}

export interface Answers {
  [key: number]: number; // id: score (-3 to 3)
}

export type MBTIType = string; // e.g., 'ENFP'

export interface TypeInfo {
  title: string;
  subtitle: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
}
