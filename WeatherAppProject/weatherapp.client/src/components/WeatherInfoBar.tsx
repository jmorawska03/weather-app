import React from "react";
import "./WeatherInfoBar.css";
import { WiHumidity, WiStrongWind } from "react-icons/wi";

type Weather = {
    city: string;
    temperature: number;
    humidity: number;
    wind: number;
    condition: string;
    icon: string;
};

type Props = {
    data: Weather | null;
};

const WeatherInfoBar: React.FC<Props> = ({ data }) => {
    if (!data)
        return;

    return (
        <div className="data-container">
            <p>{data.city.toUpperCase()}</p>
            <div className="detail-container">
                <img src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`} alt="weather icon"/>
            </div>
            <div className="detail-container detail-temeprature">{Math.round(data.temperature)} °C</div>
            <div className="detail-container detail-icons-wi">
                <WiHumidity /> Humidity <br/>{data.humidity}%
            </div>
            <div className="detail-container detail-icons-wi">
                <WiStrongWind /> Wind<br/>{data.wind} m/s
            </div>
        </div>

    );
};

export default WeatherInfoBar;