import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApiRequest from '../helpers/ApiRequest';
import '../css/NewHistory.css';

export default function NewHistory() {
    const { id } = useParams();
    const navigate = useNavigate(); 

    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState('');
    const [percentage, setPercentage] = useState('');
    const [year, setYear] = useState('');
    const [month, setMonth] = useState('');
    const [type, setType] = useState('');
    const [allocation, setAllocation] = useState({
        domestic: [],
        foreign: [],
    });

    const handleInvalidToken = () => {
        localStorage.removeItem("token");
        alert("Your session has expired, please log in again.");
        window.location.href = "/";
        return;
    }

    useEffect(() => {
        const fetchStocks = async () => {
            
            const token = localStorage.getItem("token");
            if (!token) {
                return handleInvalidToken(token);
            }
            
            try {
                const response = await ApiRequest('api/v1/stocks', 'GET', null, true);
                const data = await response.json();
                setStocks(data.data?.stocks || []);
            } catch (error) {
                console.error("stocks getirme hatası: ", error)
            }
        };
        fetchStocks();
    }, []);


    const handleAdd = () => {
        if (!selectedStock || !percentage || !type || !year || !month) {
            alert("Please fill up all the entries");
            return;
        }

        const newItem = {
            stock: selectedStock,
            percent: parseFloat(percentage)
        };

        setAllocation(prev => ({
            ...prev,
            [type]: [...prev[type], newItem]
        }));


        setSelectedStock('');
        setPercentage('');
        
    };

    const handleDelete = (type, index) => {
        setAllocation(prev => ({
            ...prev,
            [type]: prev[type].filter((_, i) => i !== index)
        }));

        
    };

    const handleSave = async () => {
        if (!year || !month) {
            alert("Year and Month are required.")
            return;
        }

        const confirmSave = window.confirm("Are you sure you wanna save?");
        if (confirmSave) {
            const payload = {
            fund: id,
            year: parseInt(year),
            month: parseInt(month),
            allocation
        };


        try {
            const response = await ApiRequest('api/v1/funds/history/new', 'POST', JSON.stringify(payload), true);

            if (response.ok) {
                window.location.href = `/fund/${id}?year=${year}&month=${month}`;
            } else {
                const errorData = await response.json();
                console.error("API errror", errorData);
                alert('kaydetme hatası')
            }
            
        }catch(error) {
            console.error("Kaydetme hatası: ", error);
            alert('kaydetme hatası')
        }
    };
}

        

    return (
        <div className="history-form-container">
            <div className="form-header">
                <h2 className="form-title">Add New History</h2>
            </div>

        <div className="side-by-side-cards">
            <div className="form-card">
                <div className="form-section">
                    <div className="form-row">
                        <div className="form-col">
                            <div className="form-group">
                                <label className="form-label">Stock:</label>
                                <select
                                    className="form-select"
                                    value={selectedStock}
                                    onChange={(e) => setSelectedStock(e.target.value)}
                                >
                                    <option value="">Select Stock</option>
                                    {stocks.map(stock => (
                                        <option key={stock._id} value={stock._id}>
                                            {stock.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-col">
                            <div className="form-group">
                                <label className="form-label">Percentage:</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={percentage}
                                    onChange={(e) => setPercentage(e.target.value)}
                                    placeholder="Enter percentage"
                                    step="0.01"
                                />
                            </div>
                        </div>

                        <div className="form-col">
                            <div className="form-group">
                                <label className="form-label">Type:</label>
                                <select
                                    className="form-select"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                >
                                    <option value="">Select Type</option>
                                    <option value="domestic">Domestic</option>
                                    <option value="foreign">Foreign</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button
                                className="add-button"
                                onClick={handleAdd}
                            >
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="form-card">
                <div className="form-section">
                    <div className="form-row">
                        <div className="form-col">
                            <div className="form-group">
                                <label className="form-label">Year:</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    min="2020"
                                    max="2025"
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    placeholder="Year"
                                />
                            </div>
                        </div>

                        <div className="form-col">
                            <div className="form-group">
                                <label className="form-label">Month:</label>
                                <input
                                    className="form-input"
                                    type="number"
                                    min="1"
                                    max="12"
                                    value={month}
                                    onChange={(e) => setMonth(e.target.value)}
                                    placeholder="Month"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

            {(allocation.domestic.length > 0 || allocation.foreign.length > 0) && (
                <div className="history-list-container">
                    <h3 className="history-list-title">Added Items:</h3>

                    {["domestic", "foreign"].map((cat) => (
                        <div key={cat}>
                            <strong className="cat-title">{cat.toUpperCase()}</strong>
                            <ul className="history-list">
                                {allocation[cat].map((item, index) => {
                                    const stockObj = stocks.find(s => s._id === item.stock);
                                    return (
                                        <li key={`${cat}-${index}`} className="history-item">
                                            <span className="history-text">
                                                {stockObj?.title || 'Unknown Stock'}, {stockObj?.code} - {item.percent}%
                                            </span>
                                            <button className="delete-button" onClick={() => handleDelete(cat, index)}>Delete</button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            )}

            <div className="form-actions">
                <button
                    className="save-button"
                    onClick={handleSave}
                >
                    Save
                </button>
            </div>
        </div>
    );
}