import { defineStore } from 'pinia'

export const useWeatherStore = defineStore('weather', {
  state: () => ({
    weather: null,
    forecast: null,
    error: ""
  }),

  actions: {
    async getWeather(city) {
      try {
        this.error = ""
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=524143b07127e9ee3154555a00f2bcbd&units=metric&lang=es`
        )

        if (!response.ok) throw new Error()

        this.weather = await response.json()

      } catch (error) {
        this.error = "Error al obtener el clima"
      }
    },

    async getForecast(city) {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=524143b07127e9ee3154555a00f2bcbd&units=metric&lang=es`
        )

        if (!response.ok) throw new Error()

        this.forecast = await response.json()

      } catch (error) {
        this.error = "Error al obtener el pronóstico"
      }
    }
  }
})