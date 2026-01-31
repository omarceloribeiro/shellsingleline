<script>
  let input = "";
  let result = "";
  let copied = false;
  let copyTimer = null;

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
<div>teste</div>
<main class="container">
  <h1>Shell Single Line</h1>
  <p>Cole seu comando quebrado em várias linhas (com <code>\</code> ou <code>`</code>) e converta para uma linha única.</p>

  <textarea
    bind:value={input}
    rows="10"
    placeholder="Cole aqui..."
    class="textarea">
  </textarea>

  <div class="actions">
    <button on:click={convert}>Converter</button>
    <button on:click={() => { input = ""; result = ""; copied = false; }} class="secondary">
      Limpar
    </button>
  </div>

  {#if result}
    <h3>Comando em uma linha</h3>
    <pre class="result">{result}</pre>

    <button on:click={copyToClipboard}>
			 {#if copied}
			  Copiado!
			{:else}
			  Copiar
			{/if}
    </button>
  {/if}
</main>
<style>
  .container { max-width: 900px; margin: 40px auto; padding: 0 16px; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
  .textarea { width: 100%; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; font-size: 14px; padding: 12px; border: 1px solid #ccc; border-radius: 10px; }
  .actions { display: flex; gap: 10px; margin: 12px 0 20px; }
  button { padding: 10px 14px; border-radius: 10px; border: 1px solid #111; background: #111; color: #fff; cursor: pointer; }
  button.secondary { background: transparent; color: #111; }
  .result { padding: 12px; border: 1px solid #ccc; border-radius: 10px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; }
</style>