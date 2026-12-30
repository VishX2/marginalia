import { getStories } from "./lib/stories";

const site = "https://marginalia-mu-one.vercel.app/";

export default async function sitemap() {
    const stories = await getStories();
    const pages = ["", "/stories", "/science", "/mystery", "/about", "/contact"];
    const storyPages = stories.map((story) => `/stories/${story.slug}`);

    return [...pages, ...storyPages].map((path) => ({ url: `${site}${path}` }));
}