<script>
  import {
    detectLang,
    setLang,
    createT,
    supported
  } from "./i18n.js";

  // idioma
  let lang = detectLang();
  let t = createT(lang);

  function onLangChange(e) {
    lang = e.target.value;
    setLang(lang);
    t = createT(lang);
  }

  // estado do app
  let input = "";
  let result = "";
  let copied = false;
  let copyTimer = null;

  function convert() {
    copied = false;

    const lines = input
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map(l => l.trim())
      .filter(l => l.length > 0);

    result = lines
      .map(line => {
        if (line.endsWith("\\") || line.endsWith("`")) {
          return line.slice(0, -1).trimEnd();
        }
        return line;
      })
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function clearAll() {
    input = "";
    result = "";
    copied = false;
  }

  async function copyToClipboard() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = result;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copied = true;
    }

    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (copied = false), 1200);
  }
</script>

<main class="container">
  <header class="header">
    <div>
      <h1>{t("title")}</h1>
      <p class="subtitle">{t("subtitle")}</p>
    </div>

    <label class="lang">
      <span>{t("language")}:</span>
      <select bind:value={lang} on:change={onLangChange}>
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="pt-BR">Português (Brasil)</option>
      </select>
    </label>
  </header>

  <textarea
    bind:value={input}
    rows="10"
    placeholder={t("placeholder")}
    class="textarea"
  />

  <div class="actions">
    <button on:click={convert}>{t("convert")}</button>
    <button on:click={clearAll} class="secondary">{t("clear")}</button>
  </div>

  {#if result}
    <h3>{t("oneLine")}</h3>
    <pre class="result">{result}</pre>

    <button on:click={copyToClipboard} class="copy">
      {#if copied}
        {t("copied")}
      {:else}
        {t("copy")}
      {/if}
    </button>
  {/if}
</main>

<style>
  .container {
    max-width: 920px;
    margin: 40px auto;
    padding: 0 16px;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  }

  .header {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 18px;
  }

  h1 {
    margin: 0 0 6px;
    font-size: 32px;
  }

  .subtitle {
    margin: 0;
    opacity: 0.8;
    max-width: 720px;
  }

  .lang {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }

  select {
    padding: 8px 10px;
    border-radius: 10px;
    border: 1px solid #ccc;
  }

  .textarea {
    width: 100%;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 14px;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 12px;
    min-height: 200px;
  }

  .actions {
    display: flex;
    gap: 10px;
    margin: 12px 0 22px;
  }

  button {
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid #111;
    background: #111;
    color: #fff;
    cursor: pointer;
  }

  button.secondary {
    background: transparent;
    color: #111;
  }

  .result {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 12px;
    overflow: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  .copy {
    margin-top: 10px;
  }

  @media (max-width: 720px) {
    .header {
      flex-direction: column;
    }
  }
</style>