import axios from "axios";

// backend ka URL (tumhara Express server jahan chal raha ho)
const serverUrl = "http://localhost:8000/api"; 

const axiosInstance = axios.create({
  baseURL: serverUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;