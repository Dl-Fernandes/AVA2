const axios = require('axios');


exports.verificarClima = async (cidade) => { 
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;        
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&lang=pt_br&units=metric`;
        const response = await axios.get(url);
        
        return {
            descricao: response.data.weather[0].description,
            temperatura: response.data.main.temp
        };
    } catch (error) {
        console.error('Erro ao verificar clima:', error.message);
        return null;
    }
};