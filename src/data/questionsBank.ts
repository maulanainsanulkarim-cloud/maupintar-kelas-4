// Bank Soal Lengkap 10 Mapel SAS Ganjil Kelas 4 SD Kurikulum Merdeka (Sidoarjo)
import type { QuestionTable } from '../types/exam';
import { BINDO_QUESTIONS } from './questionsBindo';
import { BING_QUESTIONS } from './questionsBing';
import { BJAWA_QUESTIONS } from './questionsBjawa';
import { BTQ_QUESTIONS } from './questionsBtq';
import { IPAS_QUESTIONS } from './questionsIpas';
import { MTK_QUESTIONS } from './questionsMtk';
import { PAI_QUESTIONS } from './questionsPai';
import { PJOK_QUESTIONS } from './questionsPjok';
import { PKN_QUESTIONS } from './questionsPkn';
import { SENI_QUESTIONS } from './questionsSeni';

export interface RawQuestion {
  id: string;
  number: number;
  question: string;
  table?: QuestionTable;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUESTIONS_BANK: Record<string, RawQuestion[]> = {
  bindo: BINDO_QUESTIONS,
  bing: BING_QUESTIONS,
  bjawa: BJAWA_QUESTIONS,
  btq: BTQ_QUESTIONS,
  ipas: IPAS_QUESTIONS,
  mtk: MTK_QUESTIONS,
  pai: PAI_QUESTIONS,
  pjok: PJOK_QUESTIONS,
  pkn: PKN_QUESTIONS,
  seni: SENI_QUESTIONS
};
