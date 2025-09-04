'use client'

import { supabase } from '../lib/supabaseClient';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupForm() {
    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [mobileNum, setMobileNum] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const router = useRouter();


    const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.');
            return;
        }

        setMessage('');

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                first_name: firstName,
                last_name: lastName,
                mobile_number: mobileNum,
                }
            }
        });

        if (error) {
            setMessage(error.message || 'Signup failed' )
        } else {
            setMessage('Signup successful! Check your email for verification.');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setFirstName('');
            setLastName('');
            setMobileNum('');
            // Redirect the user to a page that tells them to check their email
            router.push('/check-email');
        }
    }

    return (
      <form onSubmit={handleSignup}>
        <h2>Sign Up</h2>
        <label>First Name : </label>
        <input
          type='text'
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <label>Last Name : </label>
        <input
          type='text'
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <label>Mobile Number : </label>
        <input
          type='text'
          value={mobileNum}
          onChange={(e) => setMobileNum(e.target.value)}
          required
        />
        <label>Email : </label>
        <input
          type='text'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Password : </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          
        />
        <label>Confirm Password : </label>
        <input
          type="password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          
        />
        <button type="submit">
          Sign Up
        </button>
        {message && <p style={{ marginTop: 15 }}>{message}</p>}
      </form>
    );
}