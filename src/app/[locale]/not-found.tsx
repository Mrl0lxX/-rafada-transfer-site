import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-6xl font-semibold text-brand-800">404</p>
      <p className="mt-4 text-lg text-ink">هذه الصفحة غير موجودة · Page not found</p>
      <Link href="/ar" className="mt-8 inline-flex h-12 items-center rounded-xl bg-brand-800 px-5 font-semibold text-white hover:bg-brand-700">
        العودة للرئيسية
      </Link>
    </main>
  );
}
