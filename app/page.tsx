// app/page.tsx

import { redirect } from 'next/navigation';
import { supabaseServer } from './lib/supabaseServer';

export default async function RootPage() {
  const supabase = await supabaseServer();
  
  // Check if a user is authenticated
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    // If a user is logged in, check their profile for admin status
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single();

    if (profile?.is_admin) {
      // If the user is an admin, redirect them to the admin dashboard
      redirect('/admin');
    } else {
      // If the user is a regular user, redirect them to their dashboard
      redirect('/dashboard');
    }
  }

  // If no user is logged in, display the default content of the root page
  return (
    <div>
      <h1>Welcome to the homepage!</h1>
      <p>Please log in or sign up to continue.</p>
    </div>
  );
}