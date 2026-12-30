import { Fragment, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import rodou from "../content.json";
import { policies } from "./content";
import "./privacity.css";

const labels = rodou as unknown as Record<string, { label: string; htmlLang: string }>;

/** **negrito** e [rótulo](endereço) do texto da política. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
              {link[1]}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/**
 * /rodou/privacity é o endereço cadastrado no Play Console (português).
 * O app abre com ?lang=xx; /rodou/privacity/xx também vale.
 */
export default function RodouPrivacity() {
  const params = useParams();
  const [query] = useSearchParams();
  const asked = (params.lang ?? query.get("lang") ?? "pt").toLowerCase().split(/[-_]/)[0];
  // Idioma sem tradução: inglês.
  const lang = Object.prototype.hasOwnProperty.call(policies, asked) ? asked : "en";
  const policy = policies[lang];

  useEffect(() => {
    document.documentElement.lang = labels[lang].htmlLang;
    document.title = policy.title;
  }, [lang, policy]);

  return (
    <section className="privacity" lang={labels[lang].htmlLang}>
      <div className="container">
        <nav aria-label="Language">
          <p>
            {Object.keys(policies).map((l, i) => (
              <Fragment key={l}>
                {i > 0 && " · "}
                {l === lang ? (
                  <strong aria-current="page">{labels[l].label}</strong>
                ) : (
                  <Link to={`/rodou/privacity?lang=${l}`} lang={labels[l].htmlLang}>
                    {labels[l].label}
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
        <p>{policy.intro}</p>

        {policy.sections.map((section) => (
          <Fragment key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map((block, i) =>
              Array.isArray(block) ? (
                <ul key={i}>
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>
                  <Rich text={block} />
                </p>
              )
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
