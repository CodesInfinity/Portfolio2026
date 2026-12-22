import { useEffect, useState } from 'react'

type Weather = {
  temp: number
  code: number
}

const CODES: Record<number, { es: string; en: string; icon: string }> = {
  0: { es: 'Despejado', en: 'Clear', icon: '☀️' },
  1: { es: 'Casi despejado', en: 'Mostly clear', icon: '🌤️' },
  2: { es: 'Parcialmente nublado', en: 'Partly cloudy', icon: '⛅' },
  3: { es: 'Nublado', en: 'Overcast', icon: '☁️' },
  45: { es: 'Niebla', en: 'Fog', icon: '🌫️' },
  48: { es: 'Niebla', en: 'Fog', icon: '🌫️' },
  51: { es: 'Llovizna', en: 'Drizzle', icon: '🌦️' },
  61: { es: 'Lluvia', en: 'Rain', icon: '🌧️' },
  71: { es: 'Nieve', en: 'Snow', icon: '❄️' },
  80: { es: 'Chubascos', en: 'Showers', icon: '🌧️' },
  95: { es: 'Tormenta', en: 'Storm', icon: '⛈️' },
}

export function weatherLabel(code: number) {
  const exact = CODES[code]
  if (exact) return exact
  if (code < 3) return CODES[2]
  if (code < 50) return CODES[3]
  if (code < 70) return CODES[61]
  if (code < 80) return CODES[71]
  return CODES[80]
}

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=37.2614&longitude=-6.9447&current=temperature_2m,weather_code&timezone=Europe%2FMadrid',
      { signal: controller.signal },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const temp = data?.current?.temperature_2m
        const code = data?.current?.weather_code
        if (typeof temp === 'number' && typeof code === 'number') {
          setWeather({ temp: Math.round(temp), code })
        }
      })
      .catch(() => {
        /* weather is optional */
      })
    return () => controller.abort()
  }, [])

  return weather
}
