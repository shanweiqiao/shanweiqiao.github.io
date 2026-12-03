import { cityTimeZone, weatherCities } from '../data/weather-cities';

type Forecast = {
  temperature_2m: number;
  apparent_temperature: number;
  weather_code: number;
};

const refreshInterval = 15 * 60 * 1000;
const clockOptions = { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' } as const;
const deviceClock = new Intl.DateTimeFormat('en-GB', clockOptions);
const cityClock = new Intl.DateTimeFormat('en-GB', { ...clockOptions, timeZone: cityTimeZone });
const dates = {
  zh: new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' }),
  en: new Intl.DateTimeFormat('en', { dateStyle: 'full' }),
};
const endpoint = new URL('https://api.open-meteo.com/v1/forecast');
endpoint.search = new URLSearchParams({
  latitude: weatherCities.map(({ latitude }) => latitude).join(','),
  longitude: weatherCities.map(({ longitude }) => longitude).join(','),
  current: 'temperature_2m,apparent_temperature,weather_code',
  timezone: cityTimeZone,
}).toString();

const conditions = [
  [0, 0, '晴', 'Clear'], [1, 2, '局部多云', 'Partly cloudy'], [3, 3, '阴', 'Overcast'],
  [45, 48, '雾', 'Fog'], [51, 57, '毛毛雨', 'Drizzle'], [61, 67, '雨', 'Rain'],
  [71, 77, '雪', 'Snow'], [80, 82, '阵雨', 'Showers'], [85, 86, '阵雪', 'Snow showers'],
  [95, 99, '雷阵雨', 'Thunderstorms'],
] as const;

let forecasts: Forecast[] = [];
let checkedAt = 0;
let pending = false;
let failed = false;

function english() {
  return document.documentElement.lang.startsWith('en');
}

function showTime() {
  const now = new Date();
  const set = (selector: string, value: string) => {
    const field = document.querySelector(`[data-fixed-weather] ${selector}`);
    if (field) field.textContent = value;
  };
  set('[data-device-clock]', deviceClock.format(now));
  set('[data-device-date]', dates[english() ? 'en' : 'zh'].format(now));
  for (const field of document.querySelectorAll('[data-city-clock]')) field.textContent = cityClock.format(now);
}

function showWeather(panel: HTMLDetailsElement) {
  const en = english();
  for (const row of panel.querySelectorAll<HTMLElement>('[data-weather-city]')) {
    const forecast = forecasts[Number(row.dataset.weatherCity)];
    const temperature = row.querySelector('[data-weather-temperature]');
    const summary = row.querySelector('[data-weather-summary]');
    if (!temperature || !summary) continue;
    if (!forecast) {
      summary.textContent = failed ? (en ? 'Weather unavailable' : '天气暂不可用') : (en ? 'Waiting for weather' : '等待更新');
      continue;
    }
    const match = conditions.find(([min, max]) => forecast.weather_code >= min && forecast.weather_code <= max);
    const description = match?.[en ? 3 : 2] ?? (en ? 'Unknown weather' : '天气状况未知');
    temperature.textContent = `${Math.round(forecast.temperature_2m)}°C`;
    const freshness = failed ? (en ? ' · Last available' : ' · 上次数据') : '';
    summary.textContent = `${description}${en ? ' · Feels like ' : '，体感 '}${Math.round(forecast.apparent_temperature)}°C${freshness}`;
  }
}

async function refresh() {
  const panel = document.querySelector<HTMLDetailsElement>('[data-fixed-weather]');
  if (!panel) return;
  showTime();
  showWeather(panel);
  if (!panel.open || pending || Date.now() - checkedAt < refreshInterval) return;
  pending = true;
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(12_000) });
    if (!response.ok) throw new Error('Weather request failed');
    const payload = await response.json();
    if (!Array.isArray(payload) || payload.length !== weatherCities.length) throw new Error('Incomplete weather data');
    const current = payload.map(({ current }) => current as Forecast | undefined);
    if (current.some((value) => !value || ![
      value.temperature_2m, value.apparent_temperature, value.weather_code,
    ].every(Number.isFinite))) throw new Error('Incomplete weather data');
    forecasts = current as Forecast[];
    checkedAt = Date.now();
    failed = false;
  } catch {
    failed = true;
  } finally {
    pending = false;
    const active = document.querySelector<HTMLDetailsElement>('[data-fixed-weather]');
    if (active) showWeather(active);
  }
}

document.addEventListener('toggle', (event) => {
  if (event.target instanceof HTMLDetailsElement && event.target.matches('[data-fixed-weather][open]')) void refresh();
}, true);
document.addEventListener('astro:page-load', refresh);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) void refresh();
});
setInterval(showTime, 1000);
setInterval(refresh, 60_000);
void refresh();
