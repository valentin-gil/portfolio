"use client";

import { useLanguage } from "@/lib/useLanguage";

export default function PrivacyPolicyContent() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-25 max-w-4xl flex-grow">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {t.privacy.title}
      </h1>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {t.privacy.lastUpdated}
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[1].title}
          </h2>
          <p>{t.privacy[1].intro}</p>
          <ul className="list-none pl-2 mt-2 space-y-2">
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[1].list.name}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[1].list.email}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[1].list.message}
            </li>
          </ul>
          <p className="mt-4">{t.privacy[1].vercelAnalytics}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[2].title}
          </h2>
          <p>{t.privacy[2].intro}</p>
          <ul className="list-none pl-2 mt-2 space-y-2">
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[2].list.respond}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[2].list.follow}
            </li>
          </ul>
          <p className="mt-4">{t.privacy[2].outro}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[3].title}
          </h2>
          <p>{t.privacy[3].intro}</p>
          <ul className="list-none pl-2 mt-2 space-y-2">
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[3].list.legitimateInterest}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[3].list.consent}
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[4].title}
          </h2>
          <ul className="list-none pl-2 mt-2 space-y-2">
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[4].list.form}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[4].list.analytics}
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[5].title}
          </h2>
          <p>{t.privacy[5].content}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[6].title}
          </h2>
          <p>{t.privacy[6].intro}</p>
          <ul className="list-none pl-2 mt-2 space-y-2">
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.access}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.rectification}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.deletion}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.opposition}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.limitation}
            </li>
            <li className="before:content-['-'] before:mr-2">
              {t.privacy[6].list.portability}
            </li>
          </ul>
          <p className="mt-4">
            {t.privacy[6].outro}{" "}
            <a
              href="mailto:contact@vgil.fr"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors"
            >
              contact@vgil.fr
            </a>
            . {t.privacy[6].cnil} (
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors"
            >
              www.cnil.fr
            </a>
            )
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[7].title}
          </h2>
          <p>{t.privacy[7].content}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {t.privacy[8].title}
          </h2>
          <p>{t.privacy[8].content}</p>
        </section>
      </div>
    </div>
  );
}
