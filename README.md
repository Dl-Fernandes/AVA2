# 🏥 Sistema de Atendimento Inteligente - Clínica Médica

Este projeto é uma aplicação funcional para o agendamento de consultas médicas, integrando autenticação segura, consumo de APIs externas de localização e meteorologia, além de um painel administrativo para gestão.

## 🚀 Funcionalidades Principais

- **Autenticação Segura:** Cadastro e Login de usuários (Pacientes e Secretários) utilizando **JWT (JSON Web Token)**.
- **Agendamento Inteligente:** Registro de consultas com verificação de disponibilidade de horário (evita duplicidade de agenda).
- **Integração ViaCEP:** Busca automática de logradouro e bairro a partir do CEP informado no perfil do usuário.
- **Integração OpenWeatherMap:** Alerta dinâmico de previsão do tempo. O sistema identifica se há risco de chuva para a data da consulta agendada.
- **Painel Administrativo:** Visualização clara de todos os agendamentos, com opções para Concluir ou Cancelar atendimentos.

## 🛠️ Tecnologias Utilizadas

- **Backend:** Node.js com Framework Express.
- **Frontend:** Vue.js 3 (Vite).
- **Banco de Dados:** MongoDB (via Mongoose).
- **Segurança:** Bcrypt para hash de senhas e JWT para proteção de rotas.
- **Comunicação:** Axios para consumo de APIs.

## 📦 Como Executar o Projeto

### 1. Backend
1. Entre na pasta `clinica-backend`.
2. Execute `npm install` para instalar as dependências.
3. Configure o arquivo `.env` com sua `MONGO_URI` e `JWT_SECRET`.
4. Inicie o servidor com `node server.js`.

### 2. Frontend
1. Entre na pasta `clinica-frontend`.
2. Execute `npm install`.
3. Inicie a aplicação com `npm run dev`.
4. Acesse `http://localhost:5173` no seu navegador.

---
**Desenvolvido por:** Daniel Lima Fernandes