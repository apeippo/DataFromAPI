import { useEffect, useState } from 'react'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'


const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;


const URL = `https://api.openweathermap.org/data/2.5/weather?lat=60.403&lon=25.029&units=metric&lang=fi&appid=${API_KEY}`

interface Weather {
  main: { temp: number }
  weather: { description: string }[]
}

async function getWeather(): Promise<Weather> {
  const response = await fetch(URL);
  if (response.status === 401) throw new Error('API-avain puuttuu tai ei kelpaa.')
  if (!response.ok) throw new Error('Sään haku epäonnistui.')
  return response.json()
}

export default function App() {
  const [weather, setWeather] = useState<Weather | null>(null)
  const [error, setError] = useState('')

  // Sää haetaan kerran, kun sovellus avataan. ja siis vain tuusulan sää koska asun siel :3
  useEffect(() => {
    getWeather()
      .then(setWeather)
      .catch((e: Error) => setError(e.message))
  }, []);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Tuusula</Text>
      {!weather && !error && <ActivityIndicator size="large" />}
      {error !== '' && <Text style={styles.text}>{error}</Text>}
      {weather && (
        <>
          <Text style={styles.temp}>{Math.round(weather.main.temp)} °C</Text>
          <Text style={styles.text}>{weather.weather[0].description}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#EEF3F6',
  },
  title: { fontSize: 28, fontWeight: 'bold' },
  temp: { fontSize: 64 },
  text: { fontSize: 18 },
});