export type Dimension = "EI" | "SN" | "TF" | "JP";

export type Letter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface QuizOption {
  label: string;
  value: Letter;
}

export interface QuizQuestion {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuizOption, QuizOption];
}

export interface AnswerRecord {
  questionId: number;
  question: string;
  answer: string;
  value: Letter;
}

export interface MatchInfo {
  type: MbtiType;
  title: string;
  reason: string;
}

export interface Persona {
  type: MbtiType;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}
