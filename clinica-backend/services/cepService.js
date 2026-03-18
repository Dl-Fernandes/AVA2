const axios = require('axios');

exports.buscarEnderecoPorCEP = async (cep) => {
    try {
        const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
        return response.data;
    } catch (error) {
        throw new Error('Erro ao buscar endereço por CEP');
    }
};