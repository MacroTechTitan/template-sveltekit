<script lang="ts">
  // VITE_PROJECT_NAME is injected by AI Connect at build time (Vite only
  // exposes env vars prefixed with VITE_ to client code).
  const projectName = import.meta.env.VITE_PROJECT_NAME || "your project";
  const aiConnectUrl = "https://aiconnect.macrotechtitan.com";
</script>

<svelte:head>
  <title>{projectName} — AI Connect</title>
</svelte:head>

<main>
  <h1>{projectName}</h1>
  <p class="tagline">Your project is live.</p>
  <p>
    AI Connect provisioned this project's infrastructure. The next move is
    yours — clone the repo, start building, and AI Connect will track every
    commit.
  </p>
  <pre><code>git clone https://github.com/your-org/your-repo.git
npm install
npm run dev</code></pre>
  <footer>
    Managed by <a href={aiConnectUrl}>AI Connect</a>.
  </footer>
</main>

<style>
  :global(body) {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0d1117;
    color: #e6edf3;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    line-height: 1.6;
  }
  main {
    max-width: 40rem;
    padding: 2rem;
    text-align: center;
  }
  h1 {
    font-size: 2.25rem;
    margin: 0 0 0.25rem;
  }
  .tagline {
    font-size: 1.1rem;
    color: #7ee787;
    margin: 0 0 1.5rem;
  }
  p {
    color: #c9d1d9;
  }
  pre {
    text-align: left;
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 0.5rem;
    padding: 1rem 1.25rem;
    overflow-x: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.9rem;
    color: #d2a8ff;
  }
  footer {
    margin-top: 2rem;
    font-size: 0.9rem;
    color: #8b949e;
  }
  a {
    color: #58a6ff;
  }
</style>
