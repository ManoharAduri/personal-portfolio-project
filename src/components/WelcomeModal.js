"use client";

import { useState } from "react";
import styles from "./WelcomeModal.module.css";

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <div className={styles.content}>
          <div>
            <p className={styles.tag}>Welcome</p>
            <h2 className={styles.title}>Great to see you here.</h2>
            <p className={styles.description}>
              Explore the portfolio to see modern web projects, design-focused development, and clean user experiences built with Next.js and Tailwind CSS.
            </p>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={() => setIsOpen(false)} className={styles.button}>
              Continue to portfolio
            </button>
            <p className={styles.note}>
              This will remain visible each time the page loads until you close it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
