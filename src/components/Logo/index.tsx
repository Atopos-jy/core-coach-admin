import themeLogo from '@/assets/images/theme.png';
import styles from './index.less';

export default function Logo() {
  return (
    <div className={`${styles.logoContainer} custom-logo-container`}>
      <img src={themeLogo} alt="logo" className={styles.logoImage} />
      <div className={`${styles.logoText} custom-logo-text`}>
        <div className={styles.mainTitle}>核心力量</div>
        <div className={styles.subtitle}>少儿跑酷 | CORE STRENGTH</div>
      </div>
    </div>
  );
}
