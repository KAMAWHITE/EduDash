import { vocabularyData } from "../data/vocabulary-complete";

export interface TestQuestion {
  prompt: string;
  correctAnswer: string;
  options: string[];
}

export function buildUnitQuestions(unitId: number): TestQuestion[] {
  const unit = vocabularyData.find((item) => item.id === unitId);
  if (!unit) return [];

  const items = [...unit.partA, ...unit.partB];
  const pool = items.slice(0, Math.min(items.length, 10));

  return pool.map((item, index) => {
    const distractors = items
      .filter((candidate) => candidate.word !== item.word)
      .slice(index, index + 3);

    if (distractors.length < 3) {
      const fallback = items
        .filter((candidate) => candidate.word !== item.word && !distractors.includes(candidate))
        .slice(0, 3 - distractors.length);

      distractors.push(...fallback);
    }

    const options = [item.word, ...distractors.map((candidate) => candidate.word)];
    const rotation = index % options.length;
    const orderedOptions = options.map((_, optionIndex) => options[(optionIndex + rotation) % options.length]);

    return {
      prompt: item.definition,
      correctAnswer: item.word,
      options: orderedOptions,
    };
  });
}
