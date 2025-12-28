import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function RegisterPage() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');

        // 1. Maydonlarni to'ldirishni tekshirish
        for (const key in formData) {
            if (formData[key].trim() === '') {
                setMessage('Barcha maydonlarni to\'ldirish shart!');
                return;
            }
        }

        // 2. Parollarni mos kelishini tekshirish
        if (formData.password !== formData.confirmPassword) {
            setMessage('Parollar mos kelmadi!');
            return;
        }

        // 3. LocalStorage dan mavjud foydalanuvchilarni yuklash
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // 4. Emailning noyobligini tekshirish
        const existingUser = users.find(user => user.email === formData.email);
        if (existingUser) {
            setMessage('Bu email allaqachon ro\'yxatdan o\'tgan!');
            return;
        }

        // 5. Yangi foydalanuvchini yaratish va saqlash
        const newUser = {
            id: Date.now(), 
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password, // Haqiqiy loyihalarda parollar HASHlanishi shart!
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        setMessage('✅ Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Endi tizimga kirishingiz mumkin.');
        
        // Kirish sahifasiga yo'naltirish
        setTimeout(() => {
            navigate('/login'); 
        }, 1500);
    };

    return (
        <div className="auth-container">
            <form className="auth-form register-form" onSubmit={handleSubmit}>
                <h2>Ro'yxatdan O'tish</h2>
                
                {message && <div className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>{message}</div>}

                <div className="form-group">
                    <label htmlFor="fullName">To'liq ism</label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Parol</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="confirmPassword">Parolni tasdiqlash</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="auth-button">
                    Ro'yxatdan O'tish
                </button>
                
                <p className="auth-link">
                    Hisobingiz bormi? <Link to="/signup">Kirish</Link>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;