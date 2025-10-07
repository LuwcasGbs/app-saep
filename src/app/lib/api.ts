import axios from 'axios'

//Cria uma instância do Axios coma URL base da sua API
const api = axios.create({
    baseURL: 'http://localhost:8080',
});

export default api;