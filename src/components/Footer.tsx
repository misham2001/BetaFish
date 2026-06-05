import Link from 'next/link';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h3 className="gradient-text">BettaLuxury</h3>
          <p>The premium online marketplace specializing in rare, exotic, and competition-grade Betta Fish.</p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon} aria-label="Email"><Mail size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Phone"><Phone size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Location"><MapPin size={20} /></a>
          </div>
        </div>
        
        <div className={styles.linksColumn}>
          <h4>Shop</h4>
          <ul className={styles.linksList}>
            <li><Link href="#">All Betta Fish</Link></li>
            <li><Link href="#">Featured Varieties</Link></li>
            <li><Link href="#">Aquarium Essentials</Link></li>
            <li><Link href="#">Gift Cards</Link></li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4>Resources</h4>
          <ul className={styles.linksList}>
            <li><Link href="#">Betta Care Guide</Link></li>
            <li><Link href="#">Breeding Program</Link></li>
            <li><Link href="#">Tank Setup Tips</Link></li>
            <li><Link href="#">FAQ</Link></li>
          </ul>
        </div>

        <div className={styles.linksColumn}>
          <h4>Support</h4>
          <ul className={styles.linksList}>
            <li><Link href="#">Contact Us</Link></li>
            <li><Link href="#">Shipping Policy</Link></li>
            <li><Link href="#">Returns & Exchanges</Link></li>
            <li><Link href="#">Track Order</Link></li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <p>&copy; {new Date().getFullYear()} BettaLuxury. All rights reserved.</p>
        <div className={styles.guaranteeBadge}>
          <ShieldCheck size={20} />
          Live Arrival Guarantee
        </div>
      </div>
    </footer>
  );
}
