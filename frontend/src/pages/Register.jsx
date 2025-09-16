import React, { useState } from 'react';
import api from '../api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

const handleRegister = async (e) => {
  e.preventDefault();

  try {
    // 1️⃣ Obtenir le CSRF cookie depuis Laravel
    await api.get('/sanctum/csrf-cookie');

    // 2️⃣ Envoyer la requête POST pour l'inscription
    const res = await api.post('/api/register', {
      name,
      email,
      password,
      password_confirmation: password,
    });

    console.log(res.data);
    setMessage("Inscription réussie 🎉");
  } catch (err) {
    console.error(err.response?.data || err);
    setMessage("Erreur lors de l'inscription ❌");
  }
};

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">S'inscrire</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default Register;
