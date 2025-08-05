import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiRequest from '../helpers/ApiRequest';
import '../css/Register.css'


export default function Register() {
    const [form, setForm] = useState({
        email: '',
        password: '',
        name: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name,value } = e.target;
        setForm({ ...form, [name]: value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const body = {
            email: form.email,
            password: form.password,
            name: form.name
        }

        const response = await ApiRequest("api/v1/users/register", "POST", JSON.stringify(body), false);

        if (!response.ok) {
            const errorData = await response.json();
            setMessage(errorData.error || "Kayıt Başarısız");
            return;
        }

        const data = await response.json();
        setMessage(data.message);
        navigate("/login");
    };

    return (
        <div className='form-div'>
            <div className='form' >
                <h2 className='header'>Register</h2>
                <input
                    type='text'
                    name='name'
                    placeholder='Name'
                    value={form.name}
                    onChange={handleChange}
                    required
                    className='input'
                />
                <input 
                    type='email'
                    name='email'
                    placeholder='Email'
                    value={form.email}
                    onChange={handleChange}
                    required
                    className='input'
                />
                <input 
                    type='password'
                    name='password'
                    placeholder='Passwrod'
                    value={form.password}
                    onChange={handleChange}
                    required
                    className='input'
                />
                <button className="register-button" type="submit" onClick={handleSubmit}>
                    Hesap Oluştur
                </button>
                <button className="register-button" onClick={() => navigate("/login")}>
                    Giriş Yap
                </button>
                {message && <p className="register-message">{message}</p>}
            </div>
        </div>
    )
}
