type Lang = "en" | "es" | "pt-BR";

type MessageKey = "title" | "subtitle" | "placeholder" | "convert" | "clear" | "oneLine" | "copied" | "copy" | "language";

type Messages = {
  [key in Lang]: {
    [k in MessageKey]: string;
  };
};

const messages: Messages = {
  en: {
    title: "Shell Single Line",
    subtitle:
      "Paste a multi-line shell command (ending with \\ or `) and convert it into a single line.",
    placeholder: "Paste here...",
    convert: "Convert",
    clear: "Clear",
    oneLine: "Single-line command",
    copied: "Copied!",
    copy: "Copy",
    language: "Language"
  },
  "pt-BR": {
    title: "Shell Single Line",
    subtitle:
      "Cole um comando shell em várias linhas (terminando com \\ ou `) e converta para uma única linha.",
    placeholder: "Cole aqui...",
    convert: "Converter",
    clear: "Limpar",
    oneLine: "Comando em uma linha",
    copied: "Copiado!",
    copy: "Copiar",
    language: "Idioma"
  },
  es: {
    title: "Shell Single Line",
    subtitle:
      "Pega un comando de shell en varias líneas (terminando con \\ o `) y conviértelo en una sola línea.",
    placeholder: "Pega aquí...",
    convert: "Convertir",
    clear: "Limpiar",
    oneLine: "Comando en una línea",
    copied: "¡Copiado!",
    copy: "Copiar",
    language: "Idioma"
  }
};

const supported = ["en", "es", "pt-BR"];

function normalizeLang(raw: string | null | undefined): string {
  if (!raw) return "en";
  const lang = raw.replace("_", "-");

  // pt / pt-BR
  if (lang.toLowerCase().startsWith("pt")) return "pt-BR";

  // es / es-ES / es-AR etc
  if (lang.toLowerCase().startsWith("es")) return "es";

  // en / en-US etc
  if (lang.toLowerCase().startsWith("en")) return "en";

  return "en";
}

export function detectLang() {
  // 1) URL ?lang=
  if (typeof window !== "undefined") {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang) return normalizeLang(urlLang);

    // 2) localStorage
    const stored = window.localStorage.getItem("lang");
    if (stored) return normalizeLang(stored);

    // 3) navegador
    return normalizeLang(navigator.language);
  }
  return "en";
}

export function setLang(lang: string): void {
  if (typeof window === "undefined") return;
  const normalized = normalizeLang(lang);
  window.localStorage.setItem("lang", normalized);

  // opcional: refletir na URL sem recarregar
  const url = new URL(window.location.href);
  url.searchParams.set("lang", normalized);
  window.history.replaceState({}, "", url.toString());
}

export function createT(lang: string): (key: MessageKey) => string {
  const l = supported.includes(lang) ? (lang as Lang) : normalizeLang(lang) as Lang;

  return function t(key: MessageKey): string {
    return (
      messages[l]?.[key] ??
      messages["en"]?.[key] ??
      key
    );
  };
}

export { supported };