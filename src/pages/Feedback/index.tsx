import { FormEvent, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaBug, FaCheck, FaChevronRight, FaGooglePlay, FaLightbulb, FaPaperPlane } from "react-icons/fa";
import { FEEDBACK_APPS, FeedbackApp, appIcon, findApp } from "./apps";
import { Lang, detectLang, dictionaries } from "./i18n";
import styles from "./styles.module.css";

// VITE_FEEDBACK_API_URL (em .env.local) aponta para o emulador em testes.
const API_URL =
  (import.meta as any).env?.VITE_FEEDBACK_API_URL ||
  "https://us-central1-giftify-36871.cloudfunctions.net/feedbackApi";

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 3000;
const EMAIL_PATTERN = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

type FeedbackType = "suggestion" | "bug";

interface Draft {
  type: FeedbackType | null;
  message: string;
  email: string;
}

const EMPTY: Draft = { type: null, message: "", email: "" };
const draftKey = (slug: string) => `feedback-draft-${slug}`;

// localStorage pode estar bloqueado (aba anônima, webview): rascunho é bônus.
function loadDraft(slug: string): Draft {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(draftKey(slug)) || "{}") };
  } catch {
    return EMPTY;
  }
}

function saveDraft(slug: string, draft: Draft | null) {
  try {
    if (draft) localStorage.setItem(draftKey(slug), JSON.stringify(draft));
    else localStorage.removeItem(draftKey(slug));
  } catch {
    /* sem armazenamento: segue sem rascunho */
  }
}

function detectPlatform(param: string | null): string {
  if (param) return param;
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/windows/i.test(ua)) return "windows";
  return "web";
}

export default function Feedback() {
  const [params, setParams] = useSearchParams();
  const app = findApp(params.get("app"));
  const lang = detectLang(params.get("lang"));
  const t = dictionaries[lang];

  const chooseApp = (slug: string | null) => {
    const next = new URLSearchParams(params);
    if (slug) next.set("app", slug);
    else next.delete("app");
    // A versão veio do app do link; não vale para outro escolhido na lista.
    next.delete("v");
    setParams(next);
  };

  return (
    <main className={styles.page}>
      <Helmet>
        <html lang={t.htmlLang} />
        <title>{t.pageTitle(app?.name ?? "JFcoder")}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      {app ? (
        // key: trocar de app recomeça o formulário com o rascunho daquele app.
        <FeedbackForm
          key={app.slug}
          app={app}
          lang={lang}
          appVersion={params.get("v")}
          platform={detectPlatform(params.get("os"))}
          onChangeApp={() => chooseApp(null)}
        />
      ) : (
        <section className={styles.card}>
          <header className={styles.header}>
            <h1>{t.pickerTitle}</h1>
            <p>{t.pickerSubtitle}</p>
          </header>
          <ul className={styles.picker}>
            {FEEDBACK_APPS.map((item) => (
              <li key={item.slug}>
                <button type="button" onClick={() => chooseApp(item.slug)}>
                  <img src={appIcon(item)} alt="" width={48} height={48} />
                  <span>{item.name}</span>
                  <FaChevronRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className={styles.footer}>
        <Link to="/">JFcoder</Link>
      </footer>
    </main>
  );
}

interface FormProps {
  app: FeedbackApp;
  lang: Lang;
  appVersion: string | null;
  platform: string;
  onChangeApp: () => void;
}

function FeedbackForm({ app, lang, appVersion, platform, onChangeApp }: FormProps) {
  const t = dictionaries[lang];
  const [draft, setDraft] = useState<Draft>(() => loadDraft(app.slug));
  const [website, setWebsite] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [sent, setSent] = useState<{ type: FeedbackType; email: string } | null>(null);
  const openedAt = useRef(Date.now());
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  const { type, message, email } = draft;
  const messageOk = message.trim().length >= MESSAGE_MIN;
  const emailOk = !email.trim() || EMAIL_PATTERN.test(email.trim());

  useEffect(() => {
    if (!sent) saveDraft(app.slug, draft);
  }, [app.slug, draft, sent]);

  useEffect(() => {
    thanksRef.current?.focus();
  }, [sent]);

  const update = (patch: Partial<Draft>) => {
    setFailure(null);
    setDraft((current) => ({ ...current, ...patch }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!type || sending) return;
    if (!messageOk || !emailOk) {
      setShowErrors(true);
      (!messageOk ? messageRef : emailRef).current?.focus();
      return;
    }
    setSending(true);
    setFailure(null);
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app: app.slug,
          type,
          message: message.trim(),
          email: email.trim(),
          appVersion,
          platform,
          lang,
          website,
          elapsedMs: Date.now() - openedAt.current,
        }),
      });
      if (!response.ok) {
        setFailure(response.status === 429 ? t.errorRate : t.errorGeneric);
        return;
      }
      saveDraft(app.slug, null);
      setSent({ type, email: email.trim() });
    } catch {
      setFailure(t.errorGeneric);
    } finally {
      setSending(false);
    }
  };

  const sendAnother = () => {
    openedAt.current = Date.now();
    setShowErrors(false);
    setDraft({ ...EMPTY, email: sent?.email ?? "" });
    setSent(null);
  };

  if (sent) {
    return (
      <motion.section
        className={`${styles.card} ${styles.thanks}`}
        data-type={sent.type}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.span
          className={styles.check}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.15 }}
          aria-hidden="true"
        >
          <FaCheck />
        </motion.span>
        <h1 ref={thanksRef} tabIndex={-1}>{t.thanksTitle}</h1>
        <p>{t.thanks[sent.type](app.name)}</p>
        {sent.email && <p className={styles.help}>{t.thanksReply(sent.email)}</p>}
        <button type="button" className={styles.submit} onClick={sendAnother}>
          {t.sendAnother}
        </button>
        <a
          className={styles.secondary}
          href={`https://play.google.com/store/apps/details?id=${app.packageName}&hl=${t.htmlLang}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGooglePlay aria-hidden="true" /> {t.store}
        </a>
      </motion.section>
    );
  }

  return (
    <section className={styles.card} data-type={type ?? undefined}>
      <button type="button" className={styles.back} onClick={onChangeApp}>
        <FaArrowLeft aria-hidden="true" /> {t.changeApp}
      </button>
      <header className={styles.header}>
        <img src={appIcon(app)} alt="" width={72} height={72} className={styles.appIcon} />
        <h1>{t.title(app.name)}</h1>
        <p>{t.subtitle}</p>
      </header>

      <form onSubmit={submit} noValidate>
        <fieldset className={styles.types}>
          <legend>{t.typeLegend}</legend>
          {(["suggestion", "bug"] as const).map((value) => (
            <label key={value} className={styles.type} data-type={value}>
              <input
                type="radio"
                name="type"
                value={value}
                checked={type === value}
                onChange={() => update({ type: value })}
              />
              <span className={styles.typeIcon} aria-hidden="true">
                {value === "bug" ? <FaBug /> : <FaLightbulb />}
              </span>
              <strong>{t.types[value].title}</strong>
              <small>{t.types[value].text}</small>
            </label>
          ))}
        </fieldset>

        {type && (
          <motion.div
            className={styles.fields}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className={styles.field}>
              <label htmlFor="fb-message">{t.messageLabel[type]}</label>
              <textarea
                id="fb-message"
                ref={messageRef}
                rows={6}
                maxLength={MESSAGE_MAX}
                placeholder={t.placeholder[type]}
                value={message}
                onChange={(e) => update({ message: e.target.value })}
                aria-invalid={showErrors && !messageOk}
                aria-describedby="fb-message-help"
              />
              <div id="fb-message-help" className={styles.meta}>
                <span className={styles.error}>
                  {showErrors && !messageOk ? t.tooShort(MESSAGE_MIN) : ""}
                </span>
                <span>{message.length}/{MESSAGE_MAX}</span>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="fb-email">
                {t.emailLabel} <span className={styles.optional}>{t.optional}</span>
              </label>
              <input
                id="fb-email"
                ref={emailRef}
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => update({ email: e.target.value })}
                aria-invalid={showErrors && !emailOk}
                aria-describedby="fb-email-help"
              />
              <p id="fb-email-help" className={showErrors && !emailOk ? styles.error : styles.help}>
                {showErrors && !emailOk ? t.invalidEmail : t.emailHelp}
              </p>
            </div>

            {/* Campo-isca: invisível para pessoas, robôs preenchem. */}
            <input
              className={styles.trap}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />

            {failure && <p className={styles.failure} role="alert">{failure}</p>}

            <button type="submit" className={styles.submit} disabled={sending}>
              {sending ? (
                <><span className={styles.spinner} aria-hidden="true" /> {t.sending}</>
              ) : (
                <><FaPaperPlane aria-hidden="true" /> {t.send[type]}</>
              )}
            </button>
          </motion.div>
        )}
      </form>
    </section>
  );
}
