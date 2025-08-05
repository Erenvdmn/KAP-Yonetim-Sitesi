import React from "react";
import '../css/Welcome.css'
import { useNavigate } from 'react-router-dom';


const WelcomePage = () => {

    const navigate = new useNavigate();

    return (
        <div className="welcome-div">
            <div className="welcome-container">
                <h1 className="welcome-header">Hoş Geldiniz</h1>
                <p className="welcome-subtitle">Devam etmek için lütfen oturum açın veya yeni bir hesap oluşturun.</p>
                <button className="welcome-button" onClick={() => navigate("/login")}>
                    Oturum Aç
                </button>
                <button className="welcome-button secondary" onClick={() => navigate("/register")}>
                    Kayıt Ol
                </button>
            </div>
        </div>
    )
};

export default WelcomePage;