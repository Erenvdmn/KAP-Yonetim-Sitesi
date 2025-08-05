import React from "react";
import { useNavigate } from "react-router-dom";
import ApiRequest from "../helpers/ApiRequest";
import '../css/Login.css'


export default function Login() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [message, setMessage] = React.useState("");
    const navigate = useNavigate();

    React.useEffect(() => {
        const token = localStorage.getItem("token");
        if(token) {
            navigate("/home")
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const body = {
            email,
            password
        };

        const response = await ApiRequest("api/v1/users/login", "POST", JSON.stringify(body), false);

        const data = await response.json();

        if (!response.ok) {
            setMessage(data.error || "Giriş Başarısız");
            return;
        }


        if (data.data && data.data.token) {
            localStorage.setItem("token", data.data.token);
            navigate("/home")
        } else {
                setMessage(data.message);
        }
    };

    return (
        <div className="login-div">
            <div className="form">
                <h2 className="login-header">Login</h2>
                
                <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="login-input"
                />
                
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="login-input"
                />
                <button className="login-button" type="submit" onClick={handleSubmit}>
                    Login
                </button>
                <button className="login-button" type="button" onClick={() => navigate("/register")}>
                    Register
                </button>                    
                    
                {message && <p className="login-message">{message}</p>}
            </div>
        </div>
    );
}