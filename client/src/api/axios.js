// import axios from "axios";

// // backend ka URL (tumhara Express server jahan chal raha ho)
// const serverUrl = "http://localhost:8000/api"; 

// const axiosInstance = axios.create({
//   baseURL: serverUrl,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default axiosInstance;

import axios from "axios";

export const serverUrl = import.meta.env.VITE_SERVER_URL;

const axiosInstance = axios.create({
  baseURL: `${serverUrl}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default axiosInstance;
