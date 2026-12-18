import styles from './Loading.module.css';

export const Loading = () => (
  <div className={styles.loader} role="status" aria-label="Loading"></div>
);

export default Loading;
