"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { saveWrongQuestion } from "@/lib/storage";
import type { Question } from "@/types/question";

type PracticeCardProps = {
  questions: Question[];
  categoryName: string;
};

type Result = "correct" | "wrong" | null;

export default function PracticeCard({ questions, categoryName }: PracticeCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [shortAnswer, setShortAnswer] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [result, setResult] = useState<Result>(null);
  const [message, setMessage] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [hasCountedCurrent, setHasCountedCurrent] = useState(false);

  const currentQuestion = questions[currentIndex];

  const progressText = useMemo(() => {
    if (questions.length === 0) {
      return "0 / 0";
    }

    return `${currentIndex + 1} / ${questions.length}`;
  }, [currentIndex, questions.length]);

  if (!currentQuestion) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
        这个分类暂时还没有题目。
      </div>
    );
  }

  function resetCurrentAnswer() {
    setSelectedOption("");
    setShortAnswer("");
    setShowAnswer(false);
    setResult(null);
    setMessage("");
    setHasCountedCurrent(false);
  }

  function restartPractice() {
    setCurrentIndex(0);
    setCorrectCount(0);
    setWrongCount(0);
    setIsFinished(false);
    resetCurrentAnswer();
  }

  function goNext() {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
    resetCurrentAnswer();
  }

  function submitChoice() {
    if (!selectedOption) {
      setMessage("请先选择一个答案。");
      return;
    }

    if (hasCountedCurrent) {
      return;
    }

    const isCorrect = selectedOption === currentQuestion.answer;
    setResult(isCorrect ? "correct" : "wrong");
    setShowAnswer(true);
    setHasCountedCurrent(true);
    setMessage(isCorrect ? "回答正确" : "回答错误");

    if (isCorrect) {
      setCorrectCount((count) => count + 1);
    } else {
      setWrongCount((count) => count + 1);
      saveWrongQuestion(currentQuestion);
    }
  }

  function markShortAnswer(isCorrect: boolean) {
    if (hasCountedCurrent) {
      return;
    }

    setResult(isCorrect ? "correct" : "wrong");
    setHasCountedCurrent(true);
    setMessage(isCorrect ? "已记录：答对" : "已加入错题本");

    if (isCorrect) {
      setCorrectCount((count) => count + 1);
    } else {
      setWrongCount((count) => count + 1);
      saveWrongQuestion(currentQuestion);
    }
  }

  if (isFinished) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-emerald-700">{categoryName}</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">本分类题目已完成</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          本次练习答对 {correctCount} 题，答错 {wrongCount} 题。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restartPractice}
            className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            重新开始
          </button>
          <Link
            href="/"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            返回首页
          </Link>
        </div>
      </section>
    );
  }

  const isChoice = currentQuestion.type === "single-choice";

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 grid gap-3 border-b border-slate-100 pb-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">当前分类</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{categoryName}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">进度</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">{progressText}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">题目类型</p>
          <p className="mt-1 text-sm font-semibold text-slate-950">
            {isChoice ? "选择题" : "简答题"}
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-3 rounded-lg bg-slate-50 p-4 text-sm">
        <span className="font-semibold text-emerald-700">答对 {correctCount}</span>
        <span className="font-semibold text-rose-700">答错 {wrongCount}</span>
      </div>

      <h2 className="text-xl font-semibold leading-8 text-slate-950">{currentQuestion.question}</h2>

      {currentQuestion.tags.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {currentQuestion.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      {isChoice && currentQuestion.options ? (
        <div className="mt-5 space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option;
            const shouldShowWrong = result === "wrong" && isSelected;
            const shouldShowCorrect = showAnswer && option === currentQuestion.answer;

            return (
              <label
                key={option}
                className={[
                  "flex cursor-pointer items-start gap-3 rounded-md border p-4",
                  shouldShowCorrect
                    ? "border-emerald-300 bg-emerald-50"
                    : shouldShowWrong
                      ? "border-rose-300 bg-rose-50"
                      : isSelected
                        ? "border-slate-400 bg-slate-50"
                        : "border-slate-200 hover:border-emerald-300"
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option}
                  checked={isSelected}
                  disabled={hasCountedCurrent}
                  onChange={(event) => setSelectedOption(event.target.value)}
                  className="mt-1"
                />
                <span className="text-sm leading-6 text-slate-700">{option}</span>
              </label>
            );
          })}
        </div>
      ) : (
        <textarea
          value={shortAnswer}
          onChange={(event) => setShortAnswer(event.target.value)}
          placeholder="可以在这里写下自己的思路，答案不会上传，只保存在当前页面状态中。"
          className="mt-5 min-h-32 w-full rounded-md border border-slate-300 p-4 text-sm leading-6 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
      )}

      {message ? (
        <p
          className={[
            "mt-4 text-sm font-semibold",
            result === "correct" ? "text-emerald-700" : result === "wrong" ? "text-rose-700" : "text-slate-600"
          ].join(" ")}
        >
          {message}
        </p>
      ) : null}

      {showAnswer ? (
        <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50 p-5">
          {isChoice && result === "wrong" ? (
            <p className="mb-3 text-sm leading-6 text-rose-700">你选择的答案：{selectedOption}</p>
          ) : null}
          <h3 className="text-base font-semibold text-slate-950">正确答案</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">{currentQuestion.answer}</p>
          <h3 className="mt-4 text-base font-semibold text-slate-950">详细解析</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">{currentQuestion.explanation}</p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {isChoice ? (
          <button
            type="button"
            onClick={submitChoice}
            disabled={hasCountedCurrent}
            className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            提交答案
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setShowAnswer((value) => !value)}
              className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              {showAnswer ? "收起答案/解析" : "显示答案/解析"}
            </button>
            {showAnswer ? (
              <>
                <button
                  type="button"
                  onClick={() => markShortAnswer(true)}
                  disabled={hasCountedCurrent}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-100"
                >
                  答对
                </button>
                <button
                  type="button"
                  onClick={() => markShortAnswer(false)}
                  disabled={hasCountedCurrent}
                  className="rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                >
                  答错
                </button>
              </>
            ) : null}
          </>
        )}
        <button
          type="button"
          onClick={goNext}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          下一题
        </button>
      </div>
    </section>
  );
}
