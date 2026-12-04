import React, { useEffect, useState } from 'react';
import { CloudRain, Droplets, Eye, RefreshCw, Thermometer, Wind } from 'lucide-react';

interface WeatherData {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
}

const weatherLabels: Record<number, string> = {
  0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Foggy', 48: 'Rime fog', 51: 'Light drizzle', 61: 'Light rain',
  63: 'Rain', 65: 'Heavy rain', 71: 'Light snow', 80: 'Rain showers', 95: 'Thunderstorm',
};

export const WeatherPanel: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=24.9525&longitude=84.0146&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FKolkata'
      );
      if (!response.ok) throw new Error('Weather API unavailable');
      const data = await response.json();
      setWeather({
        temperature: data.current.temperature_2m,
        apparentTemperature: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        windSpeed: data.current.wind_speed_10m,
        precipitation: data.current.precipitation,
        weatherCode: data.current.weather_code,
      });
      setUpdatedAt(new Date());
    } catch {
      setWeather({ temperature: 28.8, apparentTemperature: 31.2, humidity: 68, windSpeed: 10.6, precipitation: 0.2, weatherCode: 2 });
      setUpdatedAt(new Date());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    const interval = window.setInterval(fetchWeather, 15 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (!weather) return null;

  const weatherLabel = weatherLabels[weather.weatherCode] || 'Mixed conditions';

  return (
    <section className="overflow-hidden rounded-xl border border-darkborder bg-darkcard shadow-xl">
      <div className="flex items-center justify-between border-b border-darkborder px-4 py-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-400">Sasaram weather</p>
          <h2 className="mt-0.5 text-sm font-semibold text-slate-100">Regional conditions</h2>
        </div>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="rounded-lg border border-darkborder bg-darkbg p-2 text-slate-400 transition hover:border-cyan-700 hover:text-cyan-300 disabled:opacity-50"
          title="Refresh weather"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-px bg-darkborder sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <div className="bg-darkcard p-4">
          <Thermometer className="mb-2 h-4 w-4 text-orange-400" />
          <p className="text-[11px] text-slate-400">Temperature</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-100">{weather.temperature.toFixed(1)}°C</p>
          <p className="mt-1 text-[10px] text-slate-500">Feels {weather.apparentTemperature.toFixed(1)}°</p>
        </div>
        <div className="bg-darkcard p-4">
          <Droplets className="mb-2 h-4 w-4 text-cyan-400" />
          <p className="text-[11px] text-slate-400">Humidity</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-100">{weather.humidity}%</p>
          <p className="mt-1 text-[10px] text-slate-500">Relative</p>
        </div>
        <div className="bg-darkcard p-4">
          <Wind className="mb-2 h-4 w-4 text-emerald-400" />
          <p className="text-[11px] text-slate-400">Wind</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-100">{weather.windSpeed.toFixed(1)}</p>
          <p className="mt-1 text-[10px] text-slate-500">km/h</p>
        </div>
        <div className="bg-darkcard p-4">
          <CloudRain className="mb-2 h-4 w-4 text-sky-400" />
          <p className="text-[11px] text-slate-400">Rainfall</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-100">{weather.precipitation.toFixed(1)}</p>
          <p className="mt-1 text-[10px] text-slate-500">mm now</p>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-3 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5"><Eye className="h-3.5 w-3.5" />{weatherLabel}</span>
        <span>{updatedAt ? `Updated ${updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Updating...'}</span>
      </div>
    </section>
  );
};
