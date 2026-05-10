import { useState, useEffect } from 'react';

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  weatherDesc: string;
  weatherIcon: string;
  windSpeed: number;
  humidity: number;
  isDay: boolean;
  city: string;
}

const WMO_CODES: Record<number, { desc: string; icon: string; descJP: string }> = {
  0: { desc: 'Clear sky', icon: '☀', descJP: '快晴' },
  1: { desc: 'Mainly clear', icon: '🌤', descJP: '晴れ' },
  2: { desc: 'Partly cloudy', icon: '⛅', descJP: '薄曇り' },
  3: { desc: 'Overcast', icon: '☁', descJP: '曇り' },
  45: { desc: 'Fog', icon: '🌫', descJP: '霧' },
  48: { desc: 'Rime fog', icon: '🌫', descJP: '着氷霧' },
  51: { desc: 'Light drizzle', icon: '🌦', descJP: '霧雨' },
  53: { desc: 'Drizzle', icon: '🌦', descJP: '霧雨' },
  55: { desc: 'Dense drizzle', icon: '🌧', descJP: '強い霧雨' },
  61: { desc: 'Slight rain', icon: '🌧', descJP: '小雨' },
  63: { desc: 'Moderate rain', icon: '🌧', descJP: '雨' },
  65: { desc: 'Heavy rain', icon: '🌧', descJP: '大雨' },
  71: { desc: 'Slight snow', icon: '🌨', descJP: '小雪' },
  73: { desc: 'Moderate snow', icon: '❄', descJP: '雪' },
  75: { desc: 'Heavy snow', icon: '❄', descJP: '大雪' },
  77: { desc: 'Snow grains', icon: '🌨', descJP: '霰' },
  80: { desc: 'Slight showers', icon: '🌦', descJP: 'にわか雨' },
  81: { desc: 'Moderate showers', icon: '🌧', descJP: 'にわか雨' },
  82: { desc: 'Violent showers', icon: '⛈', descJP: '激しい雨' },
  85: { desc: 'Slight snow showers', icon: '🌨', descJP: 'にわか雪' },
  86: { desc: 'Heavy snow showers', icon: '❄', descJP: '激しい雪' },
  95: { desc: 'Thunderstorm', icon: '⛈', descJP: '雷雨' },
  96: { desc: 'Thunderstorm with hail', icon: '⛈', descJP: '雷雨・雹' },
  99: { desc: 'Thunderstorm with heavy hail', icon: '⛈', descJP: '激しい雷雨' },
};

function getWeatherInfo(code: number) {
  return WMO_CODES[code] || { desc: 'Unknown', icon: '?', descJP: '不明' };
}

export function useWeather(): { data: WeatherData | null; loading: boolean; error: string | null } {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWeather(lat: number, lon: number, city: string) {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        if (cancelled) return;

        const current = json.current;
        const info = getWeatherInfo(current.weather_code);

        setData({
          temperature: Math.round(current.temperature_2m),
          weatherCode: current.weather_code,
          weatherDesc: info.desc,
          weatherIcon: info.icon,
          windSpeed: Math.round(current.wind_speed_10m),
          humidity: current.relative_humidity_2m,
          isDay: current.is_day === 1,
          city,
        });
        setLoading(false);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : 'Failed to fetch weather');
        setLoading(false);
      }
    }

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeather(pos.coords.latitude, pos.coords.longitude, 'Current Location');
        },
        () => {
          fetchWeather(39.9042, 116.4074, 'Beijing');
        },
        { timeout: 5000 }
      );
    } else {
      fetchWeather(39.9042, 116.4074, 'Beijing');
    }

    return () => { cancelled = true; };
  }, []);

  return { data, loading, error };
}
