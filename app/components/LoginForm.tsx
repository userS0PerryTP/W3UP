'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabaseClient';
import React, { useState } from 'react';
import styles from './LoginForm.module.css'; // Import the CSS module

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage('');

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setMessage(error.message || 'Login failed.');
        } else {
            const { data: { user } } = await supabase.auth.getUser();

            if (user) {
                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('is_admin')
                    .eq('id', user.id)
                    .single();

                if (profileError) {
                    setMessage('Error fetching user profile.');
                } else if (profile && profile.is_admin) {
                    router.replace('/admin');
                } else {
                    router.replace('/dashboard');
                }
            } else {
                setMessage('Login successful, but user data not found.');
            }
        }
    };

    return (
        <div className={styles.container}>
            <form onSubmit={handleLogin} className={styles.form}>
                <h2 className={styles.title}>Log In</h2>
                <div className={styles.inputGroup}>
                    <label>Email : </label>
                    <input
                        type='text'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label>Password : </label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" className={styles.button}>Log In</button>
                {message && <p className={styles.message}>{message}</p>}
                <div className={styles.link}>
                    <Link href="/forgot-password">
                        Forgot Password?
                    </Link>
                </div>
            </form>
        </div>
    );
}