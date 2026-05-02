import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Cloud, Sun, CloudRain, CloudLightning, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherMonitor = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=0.5070&longitude=101.4478&daily=weather_code,temperature_2m_max,temperature_2m_min&past_days=1&forecast_days=2&timezone=auto"
        );
        const data = await response.json();
        setWeatherData(data.daily);
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  const getWeatherIcon = (code) => {
    if (code === 0) return <Sun className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]" />;
    if (code >= 1 && code <= 3) return <Cloud className="w-12 h-12 text-gray-300 drop-shadow-[0_0_15px_rgba(209,213,219,0.5)]" />;
    if (code >= 61 && code <= 65) return <CloudRain className="w-12 h-12 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]" />;
    if (code >= 95) return <CloudLightning className="w-12 h-12 text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.6)]" />;
    return <Cloud className="w-12 h-12 text-gray-400" />;
  };

  const getWeatherDesc = (code) => {
    if (code === 0) return "Cerah";
    if (code >= 1 && code <= 3) return "Berawan";
    if (code >= 61 && code <= 65) return "Hujan";
    if (code >= 95) return "Badai Petir";
    return "Mendung";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0c10]">
        <div className="flex flex-col items-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          >
            <Sun className="w-16 h-16 text-indigo-500 mb-4 drop-shadow-[0_0_15px_rgba(99,102,241,0.6)]" />
          </motion.div>
          <p className="text-white text-xl animate-pulse font-medium tracking-widest">MEMUAT DATA...</p>
        </div>
      </div>
    );
  }

  const chartData = weatherData.time.map((date, index) => ({
    name: ["Kemarin", "Hari Ini", "Besok"][index],
    SuhuMaks: Math.round(weatherData.temperature_2m_max[index]),
    SuhuMin: Math.round(weatherData.temperature_2m_min[index]),
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.95 },
    visible: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white py-12 px-4 flex flex-col items-center selection:bg-indigo-500 selection:text-white font-sans overflow-x-hidden relative">
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 z-10 w-full max-w-5xl"
      >
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
          <MapPin className="w-4 h-4 text-indigo-400" />
          <p className="text-sm font-semibold tracking-wide text-indigo-100">Pekanbaru, Riau</p>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-purple-300 drop-shadow-lg">
          Cuaca Terkini
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-lg">Pantau pergerakan suhu dan kondisi cuaca di sekitar Anda dengan akurasi tinggi.</p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl z-10 mb-16"
      >
        {weatherData.time.map((date, index) => {
          const labels = ["Kemarin", "Hari Ini", "Besok"];
          const isToday = index === 1;
          
          return (
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              key={date} 
              className={`relative overflow-hidden backdrop-blur-xl rounded-3xl p-8 text-center transition-all duration-300
                ${isToday 
                  ? 'bg-gradient-to-br from-indigo-600/20 to-purple-900/40 border border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]' 
                  : 'bg-[#1a1c23]/60 border border-white/5 shadow-xl hover:bg-[#1a1c23]/80'}`}
            >
              {isToday && (
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"></div>
              )}
              
              <h2 className={`text-sm font-bold mb-2 uppercase tracking-[0.2em] ${isToday ? 'text-indigo-300' : 'text-slate-400'}`}>
                {labels[index]}
              </h2>
              <p className="text-xs text-slate-500 mb-8 font-medium bg-black/20 inline-block px-3 py-1 rounded-full">{date}</p>

              <div className="flex justify-center mb-6">
                {getWeatherIcon(weatherData.weather_code[index])}
              </div>

              <div className="text-7xl font-black mb-4 tracking-tighter text-white">
                {Math.round(weatherData.temperature_2m_max[index])}°
              </div>

              <div className={`inline-block rounded-full px-6 py-2 text-sm font-bold mb-8 tracking-wide border
                ${isToday ? 'bg-indigo-500/20 text-indigo-200 border-indigo-500/30' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                {getWeatherDesc(weatherData.weather_code[index])}
              </div>

              <div className="flex justify-between items-center text-sm border-t border-white/10 pt-6 px-2">
                <div className="flex flex-col items-center">
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Minimum</span>
                  <span className="text-xl font-bold text-blue-300">{Math.round(weatherData.temperature_2m_min[index])}°</span>
                </div>
                <div className="w-[1px] h-8 bg-white/10"></div>
                <div className="flex flex-col items-center">
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Maksimum</span>
                  <span className="text-xl font-bold text-rose-300">{Math.round(weatherData.temperature_2m_max[index])}°</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="w-full max-w-5xl bg-[#1a1c23]/60 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 shadow-2xl z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Grafik Fluktuasi Suhu</h2>
            <p className="text-slate-400 text-sm mt-1">Perbandingan suhu minimum dan maksimum harian</p>
          </div>
          <div className="flex gap-4 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.6)]"></div>
              <span className="text-slate-300">Maksimum</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.6)]"></div>
              <span className="text-slate-300">Minimum</span>
            </div>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fb7185" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#fb7185" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} 
                axisLine={false} 
                tickLine={false} 
                dy={10}
              />
              <YAxis 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} 
                axisLine={false} 
                tickLine={false} 
                dx={-10}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.8)', 
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '16px', 
                  color: '#fff',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                  padding: '12px 20px'
                }}
                itemStyle={{ color: '#fff', fontWeight: 'bold', padding: '4px 0' }}
                labelStyle={{ color: '#94a3b8', marginBottom: '8px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}
              />
              <Area 
                type="monotone" 
                dataKey="SuhuMaks" 
                stroke="#fb7185" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorMax)" 
                activeDot={{ r: 8, strokeWidth: 0, fill: '#fb7185', style: { filter: 'drop-shadow(0 0 10px rgba(251,113,133,0.8))' } }} 
              />
              <Area 
                type="monotone" 
                dataKey="SuhuMin" 
                stroke="#60a5fa" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorMin)" 
                activeDot={{ r: 8, strokeWidth: 0, fill: '#60a5fa', style: { filter: 'drop-shadow(0 0 10px rgba(96,165,250,0.8))' } }} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default WeatherMonitor;