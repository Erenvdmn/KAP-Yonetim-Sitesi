import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiRequest from '../helpers/ApiRequest';
import { useNavigate } from 'react-router-dom';
import '../css/Fund.css';


export default function Fund() {
    const { id } = useParams();
    const [fund, setFund] = useState({});
    const [history, setHistory] = useState([]);
    const navigate = useNavigate();

    const handleInvalidToken = () => {
        localStorage.removeItem("token");
        alert("Your session has expired, please log in again.");
        window.location.href = "/";
        return;
    }

   useEffect(() => {
    const fetchFund = async () => {

        const token = localStorage.getItem("token");
        if (!token) {
            return handleInvalidToken(token);
        }
        
        try {
            const response = await ApiRequest(`api/v1/funds`, "GET", null, true);
            const data = await response.json();
            const fund = data.data?.funds.find(f => f._id === id);
            setFund(fund || {});

            const historyRes = await ApiRequest(
                `api/v1/funds/history`,
                "POST",
                JSON.stringify({ fund: id }),
                true
            );
            
            const historyData = await historyRes.json();
            
            const fundHistories = historyData.data?.fundHistory || [];
            
            
            setHistory(Array.isArray(fundHistories) ? fundHistories : []);




        } catch (error) {
            console.error("Fund veya history getirme hatası", error);
        }
    };

    fetchFund();
}, [id]);


    return (
        <div className="fund-container">
            <div className="fund-header">
                <h2 className="fund-title">{fund.name}</h2>
                <button className="new-button" onClick={() => navigate(`/new-history/${id}`)}>
                    New
                </button>
                <table className="fund-table">
                    <thead>
                        <tr>
                            <th>Year</th>
                            <th>Month</th>
                            <th>Stock Count</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((item, index) => {
                            return (
                                <tr key={index} onClick={() => navigate(`/fund/single/${fund._id}?year=${item.year}&month=${item.month}`)}>
                                    <td>{item.year}</td>
                                    <td>{item.month}</td>
                                    <td>{item.allocation.domestic.length + item.allocation.foreign.length}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}