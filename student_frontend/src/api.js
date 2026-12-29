import axios from "axios";

const api = axios.create({
   baseURL: "http://localhost:5000/api/",
});

export default api;

//one place for the backend address. When I swap to Node later, I change only this file (if the URLs stay the same).