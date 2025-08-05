//acesso que tem como base o local da nossa api

import axios from "axios";
const apiPorta = "5289"

//apiLocal ela recebe o endereco da api
const apilocal = `http://localhost:${apiPorta}/api/`;

const apiAzure = "https://apieventpedro-d7hka3cudsdxd9gn.brazilsouth-01.azurewebsites.net/api/Login";

const api = axios.create({
  baseURL: apiAzure  
});

export default api;