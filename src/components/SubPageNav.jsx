import { ArrowLeft } from 'lucide-react';
import styles from './SubPageNav.module.css';

export default function SubPageNav({ onBack, title }) {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <button className={styles.back} onClick={onBack} aria-label="Back to home">
          <ArrowLeft size={14} strokeWidth={2.5} /> Home
        </button>
        <span className={styles.title}>{title}</span>
        <span className={styles.brand}>ramkumarp.in</span>
      </div>
    </header>
  );
}
