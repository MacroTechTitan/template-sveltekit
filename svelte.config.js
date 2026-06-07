import adapter from "@sveltejs/adapter-node";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // adapter-node produces build/index.js, run in production with `npm start`.
    adapter: adapter(),
  },
};

export default config;
