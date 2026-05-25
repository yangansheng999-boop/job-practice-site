export type QuestionType = "single-choice" | "short-answer";

export type QuestionCategory =
  | "sql"
  | "data-analysis"
  | "product-operation"
  | "growth-ads"
  | "ai"
  | "written-test";

export type Question = {
  id: string;
  category: QuestionCategory;
  type: QuestionType;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  tags: string[];
};

export type CategoryInfo = {
  slug: QuestionCategory;
  name: string;
  description: string;
};
