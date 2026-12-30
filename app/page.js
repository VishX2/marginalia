import Hero from "./components/Hero";
import StoryList from "./components/StoryList";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <StoryList />
      <Footer />
    </main>
  );
}