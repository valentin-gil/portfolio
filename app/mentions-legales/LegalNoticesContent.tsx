"use client";

import { useLanguage } from "@/lib/useLanguage";

export default function LegalNoticesContent() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-25 max-w-4xl flex-grow">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {t.legal.title}
      </h1>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[1].title}</h2>
          <p>
            {t.legal[1].editedBy} <strong>Valentin Gil</strong>
            <br />
            {t.legal[1].address} <strong>16000 Angoulême, France</strong>
            <br />
            {t.legal[1].email}{" "}
            <strong>
              <a
                href="mailto:contact@vgil.fr"
                className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                contact@vgil.fr
              </a>
            </strong>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[2].title}</h2>
          <p>
            {t.legal[2].hostedBy} <strong>Vercel Inc.</strong>
            <br />
            {t.legal[2].address}
            <br />
            {t.legal[2].phone}
            <br />
            {t.legal[2].website}{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors"
            >
              https://vercel.com
            </a>
            <br />
            {t.legal[2].email}{" "}
            <a
              href="mailto:privacy@vercel.com"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors"
            >
              privacy@vercel.com
            </a>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[3].title}</h2>
          <p>
            {t.legal[3].content.split("<br />").map((part, index) => (
              <span key={part}>
                {index > 0 && <br />}
                {part}
              </span>
            ))}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[4].title}</h2>
          <p>
            {t.legal[4].content}{" "}
            <a
              href="mailto:contact@vgil.fr"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors"
            >
              contact@vgil.fr
            </a>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[5].title}</h2>
          <p>{t.legal[5].content}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t.legal[6].title}</h2>
          <p>{t.legal[6].content}</p>
        </section>
      </div>
    </div>
  );
}
