<template>
  <div class="dashboard">
    <h1>Painel de Atendimento</h1>

    <div class="info-externa" style="background: #f0f4f8; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
      <h3 style="margin-top: 0;">Localizacao da Clinica</h3>
      <p v-if="endereco">Endereco: {{ endereco.logradouro }}, {{ endereco.bairro }} - {{ endereco.localidade }}</p>
      <p v-else>Carregando endereco pelo CEP...</p>
    </div>

    <table v-if="consultas.length > 0">
      <thead>
        <tr>
          <th>Paciente</th>
          <th>Medico</th>
          <th>Data</th>
          <th>Previsao do Tempo</th>
          <th>Status</th>
          <th>Acoes</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="consulta in consultas" :key="consulta._id">
          <td>{{ consulta.paciente?.name || consulta.nomePaciente || 'Sem Nome' }}</td>
          <td>{{ consulta.medico?.name || consulta.medico }}</td>
          <td>{{ new Date(consulta.data).toLocaleDateString('pt-BR') }}</td>
          
          <td>
            <div v-if="climaConsultas[consulta._id]">
              <span>{{ climaConsultas[consulta._id].temp }}°C - {{ climaConsultas[consulta._id].descricao }}</span>
              <div v-if="climaConsultas[consulta._id].chuva" style="color: #d9534f; font-weight: bold; margin-top: 4px;">
                 Alerta: Risco de Chuva
              </div>
            </div>
            <span v-else style="color: gray; font-size: 0.9em;">Previsao indisponivel para esta data</span>
          </td>

          <td>{{ consulta.status }}</td>
          <td>
            <button @click="concluirConsulta(consulta._id)" v-if="consulta.status === 'Agendada'">Concluir</button>
            <button @click="cancelarConsulta(consulta._id)" v-if="consulta.status === 'Agendada'">Cancelar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else>Não há consultas agendadas no momento.</p>
  </div>
</template>

<script>
import api from '../services/api';
import axios from 'axios';

export default {
  data() {
    return {
      consultas: [],
      climaConsultas: {},
      endereco: null,
      cidade: '', 
      cep: '01001000' 
    };
  },
  async mounted() {
    
    await this.loadConsultas();    
    await this.buscarCep();
    
    if (this.cidade) {
      this.buscarPrevisaoGeral();
    }
  },
  methods: {
    async loadConsultas() {
      try {
        const response = await api.get('/consultas');
        this.consultas = response.data;
      } catch (error) {
        console.error('Erro ao carregar consultas');
      }
    },

    async buscarCep() {
      try {
        
        const res = await axios.get(`https://viacep.com.br/ws/${this.cep}/json/`);
        this.endereco = res.data;
        this.cidade = res.data.localidade; 
      } catch (error) {
        console.error("Erro ao buscar CEP");
      }
    },

    async buscarPrevisaoGeral() {
      try {
        const key = 'd0ad66a6b6e8b6358c44e13dacb0a964';
        
        const res = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${this.cidade}&units=metric&lang=pt_br&appid=${key}`);
        
        const listaPrevisoes = res.data.list;

        this.consultas.forEach(consulta => {
          const dataC = consulta.data.split('T')[0];
          const encontrou = listaPrevisoes.find(item => item.dt_txt.includes(dataC));

          if (encontrou) {
            this.climaConsultas[consulta._id] = {
              temp: Math.round(encontrou.main.temp),
              descricao: encontrou.weather[0].description,
              chuva: encontrou.weather[0].main.toLowerCase().includes('rain') || encontrou.weather[0].description.includes('chuva')
            };
          }
        });
      } catch (e) {
        console.log("Erro na API de clima");
      }
    },

    async concluirConsulta(id) {
      try {
        await api.put(`/consultas/${id}/concluir`);
        this.loadConsultas();
      } catch (error) {
        alert('Erro ao concluir');
      }
    },
    
    async cancelarConsulta(id) {
      try {
        await api.delete(`/consultas/${id}`);
        this.loadConsultas();
      } catch (error) {
        alert('Erro ao cancelar');
      }
    }
  }
};
</script>

<style scoped>

table { width: 100%; border-collapse: collapse; margin-top: 20px; background: white; }
th, td { padding: 12px; border: 1px solid #ddd; text-align: left; }
th { background-color: #f8f9fa; }
button { margin-right: 5px; cursor: pointer; padding: 6px 12px; border-radius: 4px; border: none; background: #007bff; color: white; font-weight: bold; }
button:hover { background: #0056b3; }
</style>