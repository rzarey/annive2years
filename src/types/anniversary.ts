export type BabakNumber = 1 | 2 | 3 | 4 | 5;

export interface BabakMeta {
  id: BabakNumber;
  shortLabel: string;
  navLabel: string;
  fullName: string;
}

export interface PolaroidItem {
  id: number;
  img: string;
  title: string;
  front: string;
  back: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  objectPosition?: string;
}

export interface TimelinePhase {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface ScratchCardItem {
  id: string;
  tag: string;
  text: string;
}

export interface OpenWhenItem {
  id: string;
  title: string;
  body: string;
}

export interface QuizOption {
  label: 'A' | 'B';
  text: string;
  feedback: string;
}

export interface QuizItem {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface CouponItem {
  code: string;
  title: string;
  desc: string;
}
