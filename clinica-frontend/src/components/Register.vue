<template>
  <div class="register-container">
    <h2>Cadastrar Nova Conta</h2>
    <form @submit.prevent="handleRegister">
      <input v-model="name" type="text" placeholder="Nome Completo" required />
      <input v-model="email" type="email" placeholder="E-mail" required />
      <input v-model="senha" type="password" placeholder="Crie uma Senha" required />
      <input v-model="cep" type="text" placeholder="CEP (Apenas números)" required />
      
      <div class="role-selection">
        <label>Tipo de Usuário:</label>
        <select v-model="tipo">
          <option value="paciente">Paciente</option>
          <option value="admin">Secretário / Admin</option>
        </select>
      </div>

      <button type="submit">Finalizar Cadastro</button>
      <div class="footer-links">
        <router-link to="/">Já tem conta? Voltar ao Login</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const name = ref('');
const email = ref('');
const senha = ref('');
const cep = ref('');
const tipo = ref('paciente');
const router = useRouter();

const handleRegister = async () => {
  try {
    
    await axios.post('http://localhost:3000/api/auth/register', {
      name: name.value,
      email: email.value,
      senha: senha.value,
      cep: cep.value,
      tipo: tipo.value
    });
    
    alert('Usuário cadastrado com sucesso!');
    router.push('/'); 
  } catch (error) {
    const msg = error.response?.data?.message || 'Erro ao cadastrar';
    alert(msg);
  }
};
</script>

<style scoped>
.register-container { max-width: 350px; margin: 80px auto; padding: 30px; border: 1px solid #eee; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); font-family: sans-serif; }
h2 { text-align: center; color: #333; margin-bottom: 20px; }
input, select { display: block; width: 100%; margin-bottom: 15px; padding: 12px; border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box; }
.role-selection { margin-bottom: 15px; font-size: 14px; color: #666; }
button { width: 100%; padding: 12px; background-color: #007bff; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; transition: 0.3s; }
button:hover { background-color: #0056b3; }
.footer-links { text-align: center; margin-top: 15px; font-size: 13px; }
</style>