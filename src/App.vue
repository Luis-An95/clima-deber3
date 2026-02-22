<template>
  <div class="container">
    <h1>🌤 Aplicación del Clima</h1>

    <div class="search">
      <input 
        v-model="city" 
        @keyup.enter="search"
        placeholder="Escribe una ciudad..."
      />
      <button @click="search">Buscar</button>
    </div>

    <!-- Clima actual -->
    <div v-if="store.weather" class="card">
      <h2>📍 {{ store.weather.name }}</h2>
      <p>🌡 Temperatura: {{ store.weather.main.temp }} °C</p>
      <p>☁ Clima: {{ store.weather.weather[0].description }}</p>
      <p>💧 Humedad: {{ store.weather.main.humidity }}%</p>
    </div>

    <!-- Pronóstico -->
    <div v-if="store.forecast" class="card">
      <h3>📅 Pronóstico próximo:</h3>
      <p>
        {{ store.forecast.list[0].dt_txt }}
      </p>
      <p>
        {{ store.forecast.list[0].main.temp }} °C -
        {{ store.forecast.list[0].weather[0].description }}
      </p>
    </div>

    <!-- Error -->
    <p v-if="store.error" class="error">
      {{ store.error }}
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useWeatherStore } from "./stores/weatherStore"

const city = ref("")
const store = useWeatherStore()

const search = () => {
  if (!city.value) {
    store.error = "Por favor escribe una ciudad"
    return
  }

  store.getWeather(city.value)
  store.getForecast(city.value)
}
</script>

<style>
.container {
  text-align: center;
  margin-top: 50px;
  font-family: Arial, sans-serif;
}

.search {
  margin-bottom: 20px;
}

input {
  padding: 10px;
  width: 220px;
  border-radius: 8px;
  border: 1px solid #ccc;
}

button {
  padding: 10px 15px;
  margin-left: 10px;
  border-radius: 8px;
  border: none;
  background-color: #2c3e50;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #34495e;
}

.card {
  margin-top: 20px;
  padding: 20px;
  border-radius: 12px;
  background-color: #f4f4f4;
  display: inline-block;
  min-width: 300px;
}

.error {
  color: red;
  margin-top: 20px;
  font-weight: bold;
}
</style>