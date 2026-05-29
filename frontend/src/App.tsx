import React, {useState} from "react";
import "./App.css";
import SearchBar from "./components/SearchBar.tsx";
import WeatherInfoBar from "./components/WeatherInfoBar.tsx";
import ForecastCardInfoBar from "./components/ForecastCardInfoBar.tsx";
import ForecastChart from "./components/ForecastChart.tsx";
import HistoryTable from "./components/HistoryTable.tsx";

type Weather = {
    city: string;
    temperature: number;
    humidity: number;
    wind: number;
    condition: string;
    icon: string;
};

type Forecast = {
    day: string;
    temperature: number;
    icon: string;
}

type Chart = {
    time: string;
    temperature: number;
};

type ForecastResponse = {
    cards: Forecast[];
    chart: Chart[];
};

type History = {
    city: string;
    temperature: number;
    humidity: number;
    wind: number;
    condition: string;
    timestamp: string;
};

const App: React.FC = () => {
    const [weather, setWeather] = useState<Weather | null>(null);
    const [forecast, setForecast] = useState<Forecast[]>([]);
    const [chart, setChart] = useState<Chart[]>([]);
    const [history, setHistory] = useState<History[]>([]);
    const [view, setView] = useState<"main" | "second">("main");

   const fetchWeather = async (city: string) => {
    try {
        const response = await fetch(`https://weather-api.azure-api.net/weather-app/getweather?inputCity=${city}`, {
            headers: {
                "Ocp-Apim-Subscription-Key": import.meta.env.VITE_APIM_SUBSCRIPTION_KEY
            }
        });
        const data: Weather = await response.json();
        setWeather(data);
        return true;
    } catch (error) {
        console.error(error);
        return false;
        }
    };

    const fetchForecast = async (city: string) => {
        try {
            const response = await fetch(`https://weather-api.azure-api.net/weather-app/getforecast?inputCity=${city}`, {
            headers: {
                "Ocp-Apim-Subscription-Key": import.meta.env.VITE_APIM_SUBSCRIPTION_KEY
            }
        });
            const data: ForecastResponse = await response.json();
            setForecast(data.cards);
            setChart(data.chart
            );
        } catch (error) {
            console.error(error);
        }
    };

    const fetchHistory = async (city: string) => {
        try {
            const response = await fetch(`https://weather-api.azure-api.net/weather-app/gethistory?inputCity=${city}`, {
            headers: {
                "Ocp-Apim-Subscription-Key": import.meta.env.VITE_APIM_SUBSCRIPTION_KEY
            }
        });
            const data: History[] = await response.json();
            setHistory(data.slice(0, 7));
        } catch (error) {
            console.error(error);
        }
    };

    const getBackground = (condition?: string, icon?: string) => {
        const isNight = icon?.includes("n");

        switch (condition) {
            case "Clear":
                return isNight
                    ? "linear-gradient(to bottom right, #0f2027, #203a43, #2c5364)"
                    : "linear-gradient(to bottom right, #f78b1e, #ffdd00);";
            case "Clouds":
                return isNight
                    ? "linear-gradient(to bottom right, #232526, #414345)"
                    : "linear-gradient(to bottom right, #bdc3c7, #2c3e50)";
            case "Rain":
                return isNight
                    ? "linear-gradient(to bottom right, #141e30, #243b55)"
                    : "linear-gradient(to bottom right, #4b79a1, #283e51)";
            case "Snow":
                return isNight
                    ? "linear-gradient(to bottom right, #2c3e50, #4ca1af)"
                    : "linear-gradient(to bottom right, #e6dada, #ffffff)";
            case "Thunderstorm":
                return "linear-gradient(to bottom right, #0f2027, #000000)";
            default:
                return "linear-gradient(to bottom right, orange, magenta)";
        }
    };

    return (
        <div className="app" style={{background: getBackground(weather?.condition, weather?.icon)}}>
            <div className={weather ? "main-container expanded" : "main-container"}>
                <div className="header">
                    <h1>Weather App</h1>
                        <p> Today, {new Date().toLocaleDateString("en-US", {day: "numeric", month: "long",})}</p>
                        <SearchBar search={async (city) => {
                            const success = await fetchWeather(city);
                            if (success) {
                                fetchForecast(city);
                                fetchHistory(city);
                            }
                        setView("main");
                        }} />
                    {weather && (<button className="arrow" onClick={() => setView(view === "main" ? "second" : "main")}>{view === "main" ? "→" : "←"}</button>)}
                </div>
                <div className="slider-wrapper">
                    <div className={`slider ${view}`}>
                        <div className="slide">
                            <WeatherInfoBar data={weather} />
                            <ForecastCardInfoBar cards={forecast}/>
                            <ForecastChart chart={chart}/>
                        </div>
                        <div className="slide">
                            <HistoryTable history={history}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;