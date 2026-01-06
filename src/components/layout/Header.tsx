import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} container`}>
        <div className={styles.logo}>
          <Link href="/">
            Building My Future Self
          </Link>
        </div>
        <ul className={styles.navList}>
          <li><Link href="/editorial">Editorial</Link></li>
          <li><Link href="/who-am-i">Who Am I?</Link></li>
          <li><Link href="/personal-branding">Personal Branding</Link></li>
          <li><Link href="/sikap-perilaku-etika">Etika</Link></li>
          <li><Link href="/komunikasi-interpersonal">Komunikasi</Link></li>
          <li><Link href="/public-speaking-journey">Public Speaking</Link></li>
          <li><Link href="/goal-setting">Goal Setting</Link></li>
          <li><Link href="/refleksi-akhir">Refleksi</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

