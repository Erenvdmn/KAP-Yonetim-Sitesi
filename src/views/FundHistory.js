import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from "react-router-dom";
import ApiRequest from '../helpers/ApiRequest';
import '../css/FundHistory.css';


export default function FundHistory() {
    const navigate = useNavigate();
    const { id } = useParams();
        
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const year = queryParams.get("year");
    const month = queryParams.get("month");

    const [history, setHistory] = useState(null);
    const [stocks, setStocks] = useState([]);

    const handleInvalidToken = () => {
        localStorage.removeItem("token");
        alert("Your session has expired, please log in again.");
        window.location.href = "/";
        return;
    }


useEffect(() => {
    const fetchData = async () => {

        const token = localStorage.getItem("token");
        if (!token) {
            return handleInvalidToken(token);
        }
        
        try {
            const stockRes = await ApiRequest('api/v1/stocks', 'GET', null, true);
            const stockData = await stockRes.json();
            setStocks(stockData.data?.stocks || []);

            const historyRes = await ApiRequest(
                `api/v1/funds/history/single`,
                "POST",
                JSON.stringify({ fund: id, year: parseInt(year), month: parseInt(month) }),
                true
            );
            const historyData = await historyRes.json();
            setHistory(historyData.data?.fundHistory || null);
        } catch (error) {
            console.error("fetch error", error);
        }
    };

    fetchData();
}, [id]);

    return (
        <div className='stock-container'>
            <div className='stock-header'>
                <div className='stock-title'>History Detail</div>
            </div>

            {history ? (
                <table className='stock-table'>
                    <thead>
                        <tr>
                            <th>Stock</th>
                            <th>Percentage</th>
                            <th>Type</th>
                            <th>Year</th>
                            <th>Month</th>
                        </tr>
                    </thead>
                    <tbody>
                        {["domestic", "foreign"].map((type) =>
                            history.allocation[type]?.map((item, index) => {
                            const stockName = stocks.find(s => s._id === item.stock)?.title || 'Unknown';
                            return (
                                <tr key={`${type}-${index}`}>
                                <td>{stockName}</td>
                                <td>{item.percent}%</td>
                                <td>{type}</td>
                                <td>{history.year}</td>
                                <td>{history.month}</td>
                                </tr>
                            );
                            })
                        )}
                    </tbody>
                </table>
            ) : (
                <p>Loading...</p>
            )}

            <button className='back-to-fund-button' onClick={() => navigate(`/fund/${id}`)}>Back to Fund</button>
        </div>
    )
}