import AboutSection from "@/components/AboutSection";
import ContactCta from "@/components/ContactCta";
import HeroSection from "@/components/HeroSection";
import PortfolioSidebar from "@/components/PortfolioSidebar";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 py-10 md:px-10 lg:px-16">
        <HeroSection />

        <section className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <AboutSection />
          <PortfolioSidebar />
        </section>

        <ContactCta />
      </div>
    </main>
  );
}
