import { Fragment, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Rich } from "../../Rodou/Privacity";
import { languages, policies } from "./content";
import "./privacity.css";

/**
 * /goalbuilder/privacity é o endereço cadastrado no Play Console (inglês).
 * Outros idiomas em ?lang=xx.
 */
export default function GoalFlowPrivacity() {
  const [query] = useSearchParams();
  const asked = (query.get("lang") ?? "en").toLowerCase().split(/[-_]/)[0];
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
                  <Link to={`/goalbuilder/privacity?lang=${l}`} lang={languages[l].htmlLang}>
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
