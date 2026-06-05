import Image from 'next/image';
import { ChevronRight, Droplets, ShieldCheck, Truck, Plus, Star } from 'lucide-react';
import styles from './page.module.css';
import Link from 'next/link';

const varieties = [
  { id: 1, name: 'Red Dragon Scale', type: 'Plakat', price: '$85.00', image: '/red_dragon_betta.png', rating: 4.9 },
  { id: 2, name: 'Galaxy Koi', type: 'Halfmoon', price: '$120.00', image: '/galaxy_koi_betta.png', rating: 5.0 },
  { id: 3, name: 'Royal Blue Velvet', type: 'Halfmoon', price: '$95.00', image: '/hero_betta.png', rating: 4.8 },
  { id: 4, name: 'Platinum White', type: 'Crowntail', price: '$75.00', image: '/red_dragon_betta.png', rating: 4.7 }, // Reuse image for demo
  { id: 5, name: 'Purple Orchid', type: 'Dumbo Ear', price: '$110.00', image: '/galaxy_koi_betta.png', rating: 4.9 }, // Reuse image for demo
  { id: 6, name: 'Black Samurai', type: 'Plakat', price: '$150.00', image: '/red_dragon_betta.png', rating: 5.0 }, // Reuse image for demo
  { id: 7, name: 'Mustard Gas', type: 'Double Tail', price: '$65.00', image: '/hero_betta.png', rating: 4.6 }, // Reuse image for demo
  { id: 8, name: 'Alien Copper', type: 'Wild Type', price: '$180.00', image: '/galaxy_koi_betta.png', rating: 5.0 }, // Reuse image for demo
];

const features = [
  { icon: <ShieldCheck size={32} />, title: 'Premium Breeding', desc: 'Sourced from world-renowned breeders.' },
  { icon: <Droplets size={32} />, title: 'Healthy Quarantined', desc: '14-day health check before shipping.' },
  { icon: <Truck size={32} />, title: 'Secure Packaging', desc: 'Insulated boxes with heat/cold packs.' },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <div className={styles.badge}>
              <Star size={16} /> Premium Betta Fish Collection
            </div>
            <h1 className={styles.title}>
              Discover Rare &amp; <br />
              <span className="gradient-text">Exotic Betta Fish</span>
            </h1>
            <p className={styles.subtitle}>
              Browse hand-selected Betta Fish varieties bred for vibrant colors, unique fin patterns, and exceptional health.
            </p>
            
            <div className={styles.heroActions}>
              <button className="btn-primary">
                Shop Collection <ChevronRight size={18} />
              </button>
              <button className="btn-secondary">
                Explore Varieties
              </button>
            </div>

            <div className={styles.features}>
              <div className={styles.feature}><ShieldCheck size={18} className={styles.featureIcon}/> Live Arrival Guarantee</div>
              <div className={styles.feature}><ShieldCheck size={18} className={styles.featureIcon}/> Healthy Premium Breeds</div>
              <div className={styles.feature}><ShieldCheck size={18} className={styles.featureIcon}/> Nationwide Shipping</div>
              <div className={styles.feature}><ShieldCheck size={18} className={styles.featureIcon}/> Expert Fish Care Support</div>
            </div>
          </div>
          
          <div>
            <div className={`glass ${styles.showcaseCard}`}>
              <Image 
                src="/hero_betta.png" 
                alt="Featured Blue Halfmoon Betta"
                fill
                className={styles.showcaseImage}
                priority
              />
              <div className={`glass ${styles.showcaseContent}`}>
                <div className={styles.showcaseHeader}>
                  <div>
                    <div className={styles.showcaseTitle}>Royal Blue Halfmoon</div>
                    <div className={styles.feature} style={{marginTop: '4px'}}>Male &bull; Premium Grade</div>
                  </div>
                  <div className={styles.showcasePrice}>$95.00</div>
                </div>
                <button className="btn-primary" style={{width: '100%'}}>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Varieties Collection */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Fish Variety Collection</h2>
            <p className={styles.sectionSubtitle}>Explore our diverse collection of stunning Betta fish varieties, each with unique characteristics and mesmerizing colors.</p>
          </div>
          
          <div className={styles.grid4}>
            {varieties.map((fish) => (
              <div key={fish.id} className={`glass ${styles.productCard}`}>
                <Link href={`/product/${fish.id}`}>
                  <div className={styles.productImageWrap}>
                    <Image src={fish.image} alt={fish.name} fill className={styles.productImage} />
                  </div>
                  <div className={styles.productInfo}>
                    <div className={styles.productMeta}>
                      <span>{fish.type}</span>
                      <span style={{display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-gold)'}}>
                        <Star size={14} fill="currentColor" /> {fish.rating}
                      </span>
                    </div>
                    <h3 className={styles.productName}>{fish.name}</h3>
                    <div className={styles.productFooter}>
                      <span className={styles.productPrice}>{fish.price}</span>
                      <button className={styles.addBtn} aria-label="Add to cart">
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.section} style={{background: 'var(--background-secondary)'}}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Choose BettaLuxury?</h2>
            <p className={styles.sectionSubtitle}>We are dedicated to providing the highest quality Betta fish with unmatched customer service.</p>
          </div>
          
          <div className={styles.grid3}>
            {features.map((feature, i) => (
              <div key={i} className={`glass ${styles.featureBox}`}>
                <div className={styles.featureBoxIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container">
        <div className={`glass ${styles.newsletter}`}>
          <h2>Join the Betta Community</h2>
          <p>Get updates on rare fish arrivals, breeding tips, and exclusive discounts.</p>
          <div className={styles.form}>
            <input type="email" placeholder="Enter your email address" className={styles.input} />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}
