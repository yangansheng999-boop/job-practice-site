import type { Question } from "@/types/question";

export const WRONG_QUESTION_IDS_KEY = "job-practice-wrong-question-ids";

export function getWrongQuestionIds() {
  const saved = window.localStorage.getItem(WRONG_QUESTION_IDS_KEY);

  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved) as string[];
  } catch {
    return [];
  }
}

export function saveWrongQuestion(question: Question) {
  const ids = getWrongQuestionIds();

  if (!ids.includes(question.id)) {
    window.localStorage.setItem(WRONG_QUESTION_IDS_KEY, JSON.stringify([...ids, question.id]));
  }
}

export function removeWrongQuestion(questionId: string) {
  const ids = getWrongQuestionIds();
  window.localStorage.setItem(
    WRONG_QUESTION_IDS_KEY,
    JSON.stringify(ids.filter((id) => id !== questionId))
  );
}

export function clearWrongQuestions() {
  window.localStorage.removeItem(WRONG_QUESTION_IDS_KEY);
}
