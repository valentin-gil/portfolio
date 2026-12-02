import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

function Skeleton({
  className,
}: {
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-gray-200 dark:bg-[#292929] ${className}`}
    />
  );
}

export default function ProjectLoading() {
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen bg-gray-50 pt-32 pb-24 dark:bg-[#121212]"
        role="status"
        aria-busy="true"
      >
        <span className="sr-only">Chargement du projet…</span>
        <article className="mx-auto max-w-7xl px-6 sm:px-12">
          <section className="mx-auto mb-12 max-w-6xl space-y-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:grid-rows-[12rem_12rem]">
              <Skeleton className="h-56 sm:row-span-2 sm:h-full" />
              <Skeleton className="h-56 sm:h-auto" />
              <Skeleton className="h-56 sm:h-auto" />
            </div>
          </section>

          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <Skeleton className="mb-5 h-12 w-2/3 sm:h-16" />
              <div className="mb-5 flex gap-2">
                <Skeleton className="h-10 w-24 rounded-full" />
                <Skeleton className="h-10 w-32 rounded-full" />
                <Skeleton className="h-10 w-20 rounded-full" />
              </div>
              <Skeleton className="mb-4 h-4 w-48" />
              <Skeleton className="mb-2 h-5 w-full" />
              <Skeleton className="mb-2 h-5 w-11/12" />
              <Skeleton className="h-5 w-2/3" />
            </div>
            <Skeleton className="mb-16 h-12 w-40 rounded-lg" />
          </div>

          <section className="mt-16 border-t border-gray-200 pt-16 dark:border-gray-800">
            <Skeleton className="mb-10 h-10 w-64" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Skeleton className="h-80 rounded-2xl" />
              <Skeleton className="h-80 rounded-2xl" />
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
