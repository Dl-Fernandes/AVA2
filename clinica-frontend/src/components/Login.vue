<template>
    <div>
        <h1>Login</h1>

        <input v-model="email" placeholder="Email" />
        <input v-model="senha" type="password" placeholder="Senha" />

        <button @click="login">Entrar</button>
    

    <div class="opcoes-adicionais">
      <p>Não tem uma conta?</p>
      <router-link to="/register">Cadastre-se aqui</router-link>
    </div>


    </div>
</template>

<script>
// 1. Você importa a instância personalizada que criou
import api from '../services/api';

export default {
    data() {
        return {
            email: '',
            senha: ''
        }
    },
    methods: {
        async login() {
            try {
                
                const response = await api.post('/auth/login', {
                    email: this.email,
                    senha: this.senha
                });

                localStorage.setItem('token', response.data.token);
                this.$router.push('/dashboard');

            } catch (error) {
                
                alert('Login falhou: Verifique suas credenciais');
            }
        }
    }
}
</script>

<style scoped>
/* Estilização básica para o formulário não ficar bagunçado */
div {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  margin: 50px auto;
  gap: 10px;
}

h1 { text-align: center; }

input, button {
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

button {
  background-color: #007bff;
  color: white;
  cursor: pointer;
}

.opcoes-adicionais {
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  gap: 0; /* Reset do gap do flex principal */
}

.opcoes-adicionais p {
  margin-bottom: 5px;
}
</style>