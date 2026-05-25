"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, questions } from "@/lib/questions";
import { clearWrongQuestions, getWrongQuestionIds, removeWrongQuestion } from "@/lib/storage";

export default function WrongbookPage() {
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setWrongIds(getWrongQuestionIds());
    setIsReady(true);
  }, []);

  const wrongQuestions = questions.filter((question) => wrongIds.includes(question.id));

  function getCategoryName(slug: string) {
    return categories.find((category) => category.slug === slug)?.name ?? slug;
  }

  function handleRemove(questionId: string) {
    removeWrongQuestion(questionId);
    setWrongIds((ids) => ids.filter((id) => id !== questionId));
  }

  function handleClear() {
    clearWrongQuestions();
    setWrongIds([]);
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
          返回首页
        </Link>
        <header className="mb-6 mt-5">
          <h1 className="text-3xl font-bold text-slate-950">错题本</h1>
          <p className="mt-2 text-base leading-7 text-slate-600">
            这里显示你答错后保存的题目，数据只保存在当前浏览器中。
          </p>
        </header>

        {!isReady ? (
          <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">正在读取错题本...</div>
        ) : wrongQuestions.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-700">共 {wrongQuestions.length} 道错题</p>
              <button
                type="button"
                onClick={handleClear}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                清空错题本
              </button>
            </div>

            {wrongQuestions.map((question) => (
              <article key={question.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {getCategoryName(question.category)}
                  </span>
                  {question.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-lg font-semibold leading-7 text-slate-950">{question.question}</h2>
                <div className="mt-4 rounded-lg bg-slate-50 p-4">
                  <h3 className="text-sm font-semibold text-slate-950">正确答案</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{question.answer}</p>
                  <h3 className="mt-4 text-sm font-semibold text-slate-950">解析</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{question.explanation}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemove(question.id)}
                  className="mt-4 rounded-md border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
                >
                  从错题本移除
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-slate-950">目前还没有错题，继续刷题吧。</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              去任意分类里练习，选择题答错后会自动保存，简答题点击“答错”后也会保存。
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
