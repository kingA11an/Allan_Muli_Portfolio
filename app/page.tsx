import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero
        name="Allan Muli"
        role="Aspiring Software Engineer"
        tagline="I build clean, fast things for the web, and I'm learning something new every day."
      />
      <Projects />
    </main>
  );
}
