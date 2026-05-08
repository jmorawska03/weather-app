import React from "react";
import "./HistoryTable.css";

type History = {
    city: string;
    temperature: number;
    humidity: number;
    wind: number;
    condition: string;
    timestamp: string;
};

type Props = {
    history: History[]
};

const HistoryTable: React.FC<Props> = ({ history }) =>  {
    if (!history)
        return;

    return (
        <div className="history-container">
            <p>{history[0]?.city?.toUpperCase()}</p>
            <table className="table">
                <thead>
                <tr>
                    <th>Temperature</th>
                    <th>Humidity</th>
                    <th>Wind</th>
                    <th>Condition</th>
                    <th>Date</th>
                </tr>
                </thead>
                <tbody>
                {history.map((item, i) => (
                    <tr key={i}>
                        <td>{Math.round(item.temperature)}°C</td>
                        <td>{item.humidity}%</td>
                        <td>{item.wind} m/s</td>
                        <td>{item.condition}</td>
                        <td>{new Date(item.timestamp).toLocaleDateString("en-US",{day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"})}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default HistoryTable;