import { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', photo: null });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await fetch('http://localhost:5000/api/contacts');
    const data = await res.json();
    setContacts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('phone', form.phone);
    formData.append('email', form.email);
    if (form.photo) formData.append('photo', form.photo);

    await fetch('http://localhost:5000/api/contacts', {
      method: 'POST',
      body: formData
    });
    setForm({ name: '', phone: '', email: '', photo: null });
    fetchContacts();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/contacts/${id}`, { method: 'DELETE' });
    fetchContacts();
  };

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const grouped = filtered.reduce((acc, contact) => {
    const letter = contact.name[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(contact);
    return acc;
  }, {});

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase();
  const getColor = (name) => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div className={styles.container}>
      <h1>Contact Manager</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="tel"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
        />
        <button type="submit">Add Contact</button>
      </form>

      <input
        type="text"
        placeholder="Search contacts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.search}
      />

      <div className={styles.contacts}>
        {Object.keys(grouped).sort().map(letter => (
          <div key={letter}>
            <h2 className={styles.letter}>{letter}</h2>
            {grouped[letter].map(contact => (
              <div key={contact.id} className={styles.contact}>
                <div className={styles.avatar} style={{ backgroundColor: contact.photo ? 'transparent' : getColor(contact.name) }}>
                  {contact.photo ? (
                    <img src={`http://localhost:5000${contact.photo}`} alt={contact.name} />
                  ) : (
                    <span>{getInitials(contact.name)}</span>
                  )}
                </div>
                <div className={styles.info}>
                  <h3>{contact.name}</h3>
                  <p>{contact.phone}</p>
                  {contact.email && <p>{contact.email}</p>}
                </div>
                <button onClick={() => handleDelete(contact.id)} className={styles.delete}>×</button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
