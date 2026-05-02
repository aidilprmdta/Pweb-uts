export class WeatherData {
  constructor(date, maxTemp, minTemp, code) {
    this.date = date;
    this.maxTemp = maxTemp;
    this.minTemp = minTemp;
    this.code = code;
  }
}

export class WeatherService {
  constructor(latitude = 0.5070, longitude = 101.4478) {
    this.baseUrl = "https://api.open-meteo.com/v1/forecast";
    this.latitude = latitude;
    this.longitude = longitude;
  }

  async fetchWeather() {
    const url = `${this.baseUrl}?latitude=${this.latitude}&longitude=${this.longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&past_days=1&forecast_days=2&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Gagal mengambil data");
    
    const data = await response.json();
    
    // Konversi ke Objek OOP (Data Model)
    const weatherList = data.daily.time.map((date, index) => {
      return new WeatherData(
        date,
        data.daily.temperature_2m_max[index],
        data.daily.temperature_2m_min[index],
        data.daily.weather_code[index]
      );
    });

    return weatherList;
  }

  getChartData(weatherList) {
    const labels = ["Kemarin", "Hari Ini", "Besok"];
    return weatherList.map((weather, index) => ({
      name: labels[index],
      SuhuMaks: Math.round(weather.maxTemp),
      SuhuMin: Math.round(weather.minTemp),
    }));
  }
}
