import type { Letter, MbtiType } from "./types";

/**
 * 동점일 경우 I, N, T, P를 우선하는 기획 명세의 타이브레이크 규칙에 따라
 * 각 차원에서 두 번째 알파벳은 ">" (초과) 조건에서만 밀려난다.
 */
export function calculateMbti(values: Letter[]): MbtiType {
  const count = (letter: Letter) => values.filter((v) => v === letter).length;

  const first = count("E") > count("I") ? "E" : "I";
  const second = count("S") > count("N") ? "S" : "N";
  const third = count("T") > count("F") ? "T" : "F";
  const fourth = count("J") > count("P") ? "J" : "P";

  return `${first}${second}${third}${fourth}` as MbtiType;
}
