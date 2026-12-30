import Hero from "./components/Hero";
import StoryList from "./components/StoryList";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <StoryList />
    </main>
  );
}