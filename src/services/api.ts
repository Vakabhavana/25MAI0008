import axios from "axios";

const BASE_URL = "http://4.224.186.213";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

export const getAuthToken = async () => {
  try {
    const response = await api.post("/evaluation-service/auth", {
      email: "bhavanavaka25@gmail.com",
      rollNo: "25mai0008",
      accessCode: "SfFuWg",
      clientID: "123456",
      clientSecret: "qwerty",
    });

    return response.data.access_token;
  } catch (error) {
    console.log(error);
  }
};