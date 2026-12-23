import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://my-blog.luoshuzhi14789.workers.dev/",
    title: "洛书志的互联网一角",
    description: "零基础的AI尝试",
    author: "洛书志",
    profile: "https://my-blog.luoshuzhi14789.workers.dev/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Tokyo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "https://github.com/luoshuzhi14789-cpu/my-blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});
