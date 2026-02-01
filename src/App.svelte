<script lang="ts">

  import { detectLang, setLang, createT, supported } from "./lib/i18n.js";

  let lang = $state(detectLang());
  let t = $derived(createT(lang));

  function onLangChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    lang = target.value;
    setLang(lang);
  }

  let input = $state("");
  let result = $state("");
  let copied = $state(false);
  let copyTimer = $state<number | null>(null);



  function convert() {
    copied = false;

    const lines = input
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    // Junta linhas removendo o "continuation" no fim da linha
    // Ex: "docker build \" + "\n" + "-t x"  => "docker build -t x"
    result = lines
      .map((line) => {
        if (line.endsWith("\\") || line.endsWith("`")) {
          return line.slice(0, -1).trimEnd();
        }
        return line;
      })
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }

  async function copyToClipboard() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
      copied = true;

      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copied = false), 1200);
    } catch {
      // fallback simples
      const ta = document.createElement("textarea");
      ta.value = result;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);

      copied = true;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copied = false), 1200);
    }
  }
</script>

<main class="container">
  <h1>{t("title")}</h1>
  <p>{t("subtitle")}</p>

  <textarea
    bind:value={input}
    rows="10"
    placeholder={t("placeholder")} 
    class="textarea"
  ></textarea>

  <div class="actions">
    <button onclick={convert}>{t("convert")}</button>
    <button onclick={() => { input = ""; result = ""; copied = false; }} class="secondary">
      {t("clear")}
    </button>
  </div>

  {#if result}
    <h3>{t("oneLine")}</h3>
    <pre class="result">{result}</pre>

    <button onclick={copyToClipboard}>
        {#if copied}
    {t("copied")}
  {:else}
    {t("copy")}
  {/if}
    </button>
  {/if}
</main>

<footer>
  <label>
  {t("language")}:
  <select bind:value={lang} onchange={onLangChange}>
    <option value="en">English</option>
    <option value="es">Español</option>
    <option value="pt-BR">Português (Brasil)</option>
  </select>
</label>
</footer>

<style>
  .container { max-width: 900px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
  .textarea { width: 100%; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; font-size: 14px; padding: 12px; border: 1px solid #ccc; border-radius: 10px; }
  .actions { display: flex; gap: 10px; margin: 12px 0 20px; }
  button { padding: 10px 14px; border-radius: 10px; border: 1px solid #111; background: #111; color: #fff; cursor: pointer; }
  button.secondary { background: transparent; color: #111; }
  .result { padding: 12px; border: 1px solid #ccc; border-radius: 10px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; }
  footer { position: fixed; bottom: 10px; right: 10px; }
</style>