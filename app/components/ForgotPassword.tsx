'use client'

import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('');

    // Call the Supabase method to send the password reset email
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'http://localhost:3000/update-password',
    });

    if (error) {
      setMessage(error.message || 'Error sending password reset email.');
    } else {
      setMessage('Password reset email sent. Please check your inbox.');
    }
  };

  return (
    <form onSubmit={handleResetPassword}>
      <h2>Forgot Password</h2>
      <label>Email:</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit">Send Reset Email</button>
      {message && <p>{message}</p>}
    </form>
  );
}