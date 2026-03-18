'use client';

import { signup } from '@/auth/actions';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();    
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await signup(email, password);
      router.push('/user/login');
    } catch (error: any) {
      setError(error.message || 'Error en el registro');
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className='text-black flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md'>
        <h1 className='text-2xl font-bold mb-6 text-center'>Urban Pet Login</h1>

        {error && <div className='bg-red-50 text-red-700 p-3 rounded mb-4 text-sm'>{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type='email'
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Confirm Password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          {error && <p>{error}</p>}
          <button type='submit'>Sign Up</button>
        </form>

        <p className='text-center text-sm text-gray-600 mt-4'>
          ¿Ya tienes una cuenta?{' '}
          <a href='/user/signup' className='text-blue-600 hover:underline'>
            Ingresar
          </a>
        </p>
      </div>
    </div>
  );
}
