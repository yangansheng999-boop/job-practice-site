import Link from "next/link";
import { categories, questions } from "@/lib/questions";

export default function HomePage() {
  return (
    <main className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold text-emerald-700">应届生求职复习</p>
          <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
            个人求职刷题网页
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            选择一个方向开始练习，答错的题会自动进入错题本，方便之后集中复习。
          </p>
        </header>

        <section className="mb-7 rounded-lg border border-amber-200 bg-amber-50 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">错题本</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                单独的复习入口，查看并移除已经掌握的错题。
              </p>
            </div>
            <Link
              href="/wrongbook"
              className="inline-flex items-center justify-center rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              进入错题本
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-950">刷题分类</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const count = questions.filter((question) => question.category === category.slug).length;

              return (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold text-slate-950">{category.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{count} 道题</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-emerald-700">
                    开始练习
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
