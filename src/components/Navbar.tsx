import Link from 'next/link';
import { Search, ShoppingCart, User, Heart } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className="gradient-text">Betta</span>Luxury
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="/varieties" className={styles.navLink}>Varieties</Link>
          <Link href="/featured" className={styles.navLink}>Featured</Link>
          <Link href="/care-guide" className={styles.navLink}>Care Guide</Link>
          <Link href="/essentials" className={styles.navLink}>Essentials</Link>
        </div>

        <div className={styles.navActions}>
          <button className={styles.iconBtn} aria-label="Search">
            <Search size={20} />
          </button>
          <button className={styles.iconBtn} aria-label="Wishlist">
            <Heart size={20} />
          </button>
          <button className={styles.iconBtn} aria-label="User Account">
            <User size={20} />
          </button>
          <button className={styles.iconBtn} aria-label="Shopping Cart">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
