import { Fragment, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Rich } from "../Rodou/Privacity";
import type { Policy } from "../Rodou/Privacity/content";
import "./Privacity/privacity.css";

export const languages: Record<string, { label: string; htmlLang: string }> = {
  en: { label: "English", htmlLang: "en" },
  pt: { label: "Português", htmlLang: "pt-BR" },
  es: { label: "Español", htmlLang: "es" },
};

/**
 * Página de texto do Ilst em vários idiomas. Usa ?lang=xx ou, sem ele, o
 * idioma do navegador; sem tradução, inglês. `orderedSections`
 * são os índices das seções cujas listas são passos numerados.
 */
export default function PolicyPage({
  path,
  policies,
  orderedSections = [],
}: {
  path: string;
  policies: Record<string, Policy>;
  orderedSections?: number[];
}) {
  const [query] = useSearchParams();
  const asked = (query.get("lang") ?? navigator.language ?? "en").toLowerCase().split(/[-_]/)[0];
  const lang = Object.prototype.hasOwnProperty.call(policies, asked) ? asked : "en";
  const policy = policies[lang];

  useEffect(() => {
    document.documentElement.lang = languages[lang].htmlLang;
    document.title = policy.title;
  }, [lang, policy]);

  return (
    <section className="privacity" lang={languages[lang].htmlLang}>
      <div className="container">
        <nav aria-label="Language">
          <p>
            {Object.keys(policies).map((l, i) => (
              <Fragment key={l}>
                {i > 0 && " · "}
                {l === lang ? (
                  <strong aria-current="page">{languages[l].label}</strong>
                ) : (
                  <Link to={`${path}?lang=${l}`} lang={languages[l].htmlLang}>
                    {languages[l].label}
                  </Link>
                )}
              </Fragment>
            ))}
          </p>
        </nav>

        <h1>{policy.title}</h1>
        <p>
          <strong>{policy.updatedLabel}:</strong> {policy.updated}
        </p>
        <p>
          <Rich text={policy.intro} />
        </p>

        {policy.sections.map((section, s) => {
          const List = orderedSections.includes(s) ? "ol" : "ul";
          return (
            <Fragment key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((block, i) =>
                Array.isArray(block) ? (
                  <List key={i}>
                    {block.map((item) => (
                      <li key={item}>
                        <Rich text={item} />
                      </li>
                    ))}
                  </List>
                ) : (
                  <p key={i}>
                    <Rich text={block} />
                  </p>
                )
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
