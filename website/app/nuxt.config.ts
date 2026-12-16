// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseURL: "/",
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Maxence Bessi - FullStack Developer",
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/favicon.svg"
        },
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon.png"
        }
      ],
      meta: [
        { name: "description", content: "Maxence Bessi, développeur passionné, spécialisé dans la création d'applications et l'exploration de technologies variées pour proposer des solutions performantes et innovantes." },
        { name: "theme-color", content: "#f43f5e" }
      ],
    }
  },
  devtools: { enabled: true },
  devServer: {
    port: 5173
  },
  srcDir: "src/",
  css: [
    "./assets/main.css",
    "intro.js/introjs.css"
  ],
  modules: ["@nuxt/ui", "@nuxt/content", "nuxt-og-image", "@c1ach0/nppt"],
  ui: {
    colorMode: true,
  },
  content: {
    // Base SQLite d'exécution (relative au serveur : .output/server/.data/content),
    // dossier rendu accessible en écriture à l'utilisateur node dans le Dockerfile
    database: {
      type: "sqlite",
      filename: "./.data/content/contents.sqlite"
    },
    experimental: {
      // node:sqlite (Node >= 22.5) : pas de module natif à compiler
      sqliteConnector: "native"
    },
    build: {
      markdown: {
        highlight: {
          theme: {
            default: "github-light",
            dark: "github-dark"
          },
          langs: ["ts", "js", "vue", "rust", "csharp", "python", "toml", "html", "css", "json", "bash", "shell", "php", "java", "yaml", "dockerfile", "sql", "md"]
        }
      }
    }
  },
  routeRules: {
    // Ancienne page du projet, remplacée par la nouvelle version de Foxpile
    "/projets/foxpile-companion": { redirect: { to: "/projets/foxpile", statusCode: 301 } }
  },
  runtimeConfig: {
    // Dossier de stockage des vues du blog (surchargeable via NUXT_VIEWS_DIR)
    viewsDir: "./.data/views"
  },
  hooks: {
    // Calcule le temps de lecture des articles du blog (~200 mots / minute)
    "content:file:afterParse"(ctx) {
      const { file, content } = ctx;
      if (!file.id.startsWith("blog/") || typeof file.body !== "string") return;
      const text = file.body
        .replace(/^---[\s\S]*?---/, "")
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/[#>*_`\[\]()!:{}-]/g, " ");
      const words = text.split(/\s+/).filter(Boolean).length;
      (content as Record<string, unknown>).readingTime = Math.max(1, Math.round(words / 200));
    }
  }
  // ogImage: {
  //   defaults: {
  //     cacheMaxAgeSeconds: 60 * 60 * 24 * 7 // 7 days
  //   }
  // }
})
