import AboutSection from "@/components/AboutSection";
import ContactCta from "@/components/ContactCta";
import HeroSection from "@/components/HeroSection";
import PortfolioSidebar from "@/components/PortfolioSidebar";
import WelcomeModal from "@/components/WelcomeModal";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <WelcomeModal />

      <div className={styles.container}>
        <HeroSection />

        <section className={styles.gridSection}>
          <AboutSection />
          <PortfolioSidebar />
        </section>

        <ContactCta />
      </div>
    </main>
  );
}
