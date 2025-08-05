import React, { useState, useEffect } from 'react';
import ApiRequest from '../helpers/ApiRequest';
import '../css/Home.css';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';


export default function Home() {
    const [funds, setFunds] = useState([]);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    //is token valid?
    const isTokenValid = (token) => {
        try {
            const decodedToken = jwtDecode(token);
            const currentTime = Date.now() / 1000;
            return decodedToken.exp > currentTime;
        } catch (error) {
            console.error("Token decoding error: ", error);
            return false;
        }
    }

    const handleInvalidToken = () => {
        localStorage.removeItem("token");
        alert("Your session has expired, please log in again.");
        window.location.href = "/";
        return;
    }

    const filteredFunds = funds.filter(fund => 
        fund.name.toLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
        fund.code.toLocaleLowerCase().includes(searchTerm.toLowerCase())
    );


    useEffect(() => {
        const fetchFunds = async () => {
            const token = localStorage.getItem("token");
            if(!token || !isTokenValid(token)) {
                return handleInvalidToken();
            }
            const response = await ApiRequest("api/v1/funds", "GET", null, true);
            const data = await response.json();

            if (response.ok) {
                setFunds(data.data.funds)
            } else {
                setError(data.error || "Veriler alınamadı")
            }

        };

        fetchFunds();
    }, []);
    
    if (error) {
        return <p>Hata: {error}</p>
    }

    return (
        <div className='home-div'>
            <div className='table-header'>
                <h1 className='page-title'>Funds</h1>
                <div className='header-controls'/>
            </div>
            
            <div className='table-controls'>
                <div className='search-container'>
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        className='search-input'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className='table-container'>
                <table className='products-table'>
                    <thead>
                        <tr>
                            <th>Funds</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredFunds.map((fund) => (
                            <tr key={fund._id} className='table-row' onClick={() => navigate(`/fund/${fund._id}`)}>
                                <td className='item-cell'>
                                    <div className='item-info'>
                                        <span>{fund.name} ({fund.code})</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}