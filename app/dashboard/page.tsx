'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { User } from '@supabase/supabase-js'; // Import the User type

export default function Dashboard() {
  // 1. Define state with the User type, allowing for null
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if a session exists on the client side
    const fetchUser = async () => {
      // 2. The data returned is now typed automatically
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // 3. Set the user object in state
        setUser(user);
      }
    };

    fetchUser();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {/* 4. Access the email property safely */}
      {user ? (
        <h1>Hello, {user.email}!</h1>
      ) : (
        <p>Please log in to view the dashboard.</p>
      )}
    </div>
  );
}