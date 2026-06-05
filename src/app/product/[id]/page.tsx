import Image from 'next/image';
import { Star, Truck, ShieldCheck, Heart } from 'lucide-react';
import styles from './page.module.css';

// Mock data fetcher
function getProductData(id: string) {
  return {
    id,
    name: 'Royal Blue Velvet Halfmoon',
    price: '$95.00',
    type: 'Halfmoon Betta',
    rating: 4.8,
    reviews: 124,
    images: ['/hero_betta.png', '/hero_betta.png', '/hero_betta.png', '/hero_betta.png'],
    description: 'The Royal Blue Velvet Halfmoon is a breathtaking specimen known for its deep, rich blue coloration and perfectly symmetrical 180-degree tail spread. Bred for both color intensity and fin structure, this male is an absolute showstopper for any premium aquarium setup.',
    breeder: 'Aquatic Gems, Thailand',
    age: '4 Months',
    size: 'Medium (1.5 inches)',
    temperament: 'Aggressive (Keep alone)',
    careLevel: 'Moderate'
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductData(id);

  return (
    <div className={`container ${styles.productContainer}`}>
      {/* Left: Gallery */}
      <div className={styles.gallery}>
        <div className={styles.mainImageWrap}>
          <Image src={product.images[0]} alt={product.name} fill className={styles.mainImage} priority />
        </div>
        <div className={styles.thumbnails}>
          {product.images.map((img, i) => (
            <div key={i} className={styles.thumbnailWrap}>
              <Image src={img} alt={`${product.name} ${i}`} fill className={styles.thumbnail} />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Info */}
      <div className={styles.info}>
        <div className={styles.header}>
          <div style={{color: 'var(--accent-turquoise)', marginBottom: '8px', fontWeight: 500}}>{product.type}</div>
          <h1>{product.name}</h1>
          <div className={styles.meta}>
            <span style={{display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-gold)'}}>
              <Star size={16} fill="currentColor" /> {product.rating} ({product.reviews} reviews)
            </span>
            <span>&bull;</span>
            <span>Breeder: {product.breeder}</span>
          </div>
        </div>

        <div className={styles.price}>{product.price}</div>

        <div className={styles.description}>
          <p>{product.description}</p>
        </div>

        <div className="glass" style={{padding: '24px', borderRadius: '16px', display: 'flex', gap: '24px'}}>
          <div><strong>Age:</strong> <br/><span style={{color: 'var(--foreground-muted)'}}>{product.age}</span></div>
          <div><strong>Size:</strong> <br/><span style={{color: 'var(--foreground-muted)'}}>{product.size}</span></div>
          <div><strong>Care:</strong> <br/><span style={{color: 'var(--foreground-muted)'}}>{product.careLevel}</span></div>
        </div>

        <div className={styles.options}>
          <h3>Gender</h3>
          <div className={styles.optionGrid}>
            <button className={styles.optionBtn} style={{borderColor: 'var(--accent-turquoise)', background: 'rgba(6, 182, 212, 0.1)'}}>Male</button>
            <button className={styles.optionBtn}>Female</button>
          </div>
        </div>

        <div className={styles.options}>
          <h3>Size</h3>
          <div className={styles.optionGrid}>
            <button className={styles.optionBtn}>Small</button>
            <button className={styles.optionBtn} style={{borderColor: 'var(--accent-turquoise)', background: 'rgba(6, 182, 212, 0.1)'}}>Medium</button>
            <button className={styles.optionBtn}>Large</button>
          </div>
        </div>

        <div className={styles.actions}>
          <button className="btn-primary" style={{flex: 2}}>Add to Cart</button>
          <button className="btn-secondary" style={{flex: 1, padding: '12px'}}><Heart size={20} /></button>
        </div>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px', fontSize: '0.9rem', color: 'var(--foreground-muted)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Truck size={16} color="var(--accent-turquoise)"/> Ships securely within 24 hours</div>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}><ShieldCheck size={16} color="var(--accent-turquoise)"/> Live Arrival Guarantee Included</div>
        </div>
      </div>
    </div>
  );
}
