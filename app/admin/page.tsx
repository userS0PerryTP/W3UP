// app/admin/page.tsx
import { redirect } from 'next/navigation';
import { supabaseServer } from '../lib/supabaseServer';
import ProductManager from '../components/ProductManager';
import styles from './AdminDashboardPage.module.css'; // Import the CSS module

export default async function AdminDashboardPage() {
  // Call the function to create the client instance
  const supabase = await supabaseServer();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single();

  if (error || !profile?.is_admin) {
    redirect('/');
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        <p className={styles.subtitle}>Welcome, Administrator ({user.email})!</p>
      </header>
      <main className={styles.mainContent}>
        <ProductManager />
      </main>
    </div>
  );
}