import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SignUp.css'; 
// Eslatma: CSS fayl nomi LoginPage.css deb berildi, lekin ichidagi kontent RegisterPage.css bilan bir xil bo'lishi mumkin.

function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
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

        // 1. Maydonlarni tekshirish
        if (!formData.email || !formData.password) {
            setMessage('Email va parol kiritish shart!');
            return;
        }

        // 2. LocalStorage dan foydalanuvchilarni yuklash
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // 3. Foydalanuvchini email bo'yicha topish
        const foundUser = users.find(user => user.email === formData.email);

        if (foundUser) {
            // 4. Parolni tekshirish
            if (foundUser.password === formData.password) {
                
                // Muvaffaqiyatli kirish!
                setMessage(`✅ Xush kelibsiz, ${foundUser.fullName}!`);
                
                // Kirish ma'lumotlarini saqlash (misol uchun)
                localStorage.setItem('currentUser', JSON.stringify({
                    id: foundUser.id,
                    fullName: foundUser.fullName,
                    email: foundUser.email
                }));
                
                // Asosiy sahifaga yo'naltirish
                setTimeout(() => {
                    navigate('/'); 
                }, 1500);
                
            } else {
                setMessage('Noto\'g\'ri parol kiritildi!');
            }
        } else {
            setMessage('Bunday email bilan ro\'yxatdan o\'tilmagan!');
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form login-form" onSubmit={handleSubmit}>
                <h2>Tizimga Kirish</h2>
                
                {message && <div className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>{message}</div>}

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

                <button type="submit" className="auth-button">
                    Kirish
                </button>
                
                <p className="auth-link">
                    Hisobingiz yo'qmi? <Link to="/login">Ro'yxatdan O'tish</Link>
                </p>
            </form>
        </div>
    );
}

export default LoginPage;