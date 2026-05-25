import Link from "next/link";
import { notFound } from "next/navigation";
import PracticeCard from "@/components/PracticeCard";
import { getCategory, getQuestionsByCategory } from "@/lib/questions";

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategory(params.slug);
  const categoryQuestions = getQuestionsByCategory(params.slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
          返回首页
        </Link>
        <header className="mb-6 mt-5">
          <h1 className="text-3xl font-bold text-slate-950">{category.name}</h1>
        </header>
        <PracticeCard questions={categoryQuestions} categoryName={category.name} />
      </div>
    </main>
  );
}
