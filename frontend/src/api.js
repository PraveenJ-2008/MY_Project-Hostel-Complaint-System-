import axios from "axios";

const API = axios.create({
  baseURL: "https://my-project-hostel-complaint-system.vercel.app"
});

export default API;
