import Link from 'next/link';
import styles from './css/not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1>Page not found</h1>
      <p>The requested page could not be found.</p>
      <Link className="button" href="/">Back to home</Link>
    </main>
  );
}
