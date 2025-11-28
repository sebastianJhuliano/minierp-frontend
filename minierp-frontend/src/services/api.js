import axios from "axios";
import { API_CONFIG } from "../config/apiConfig";
import { obtenerToken } from "./auth";




// Cliente Axios apuntando al backend de MiniERP
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
});





// Agregamos el token JWT automaticamente si existe
api.interceptors.request.use(
  (config) => {
    const token = obtenerToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);






// AUTH







export async function loginUsuario(email, password) {
  const url = API_CONFIG.ENDPOINTS.LOGIN;
  const body = { email, password };

  const respuesta = await api.post(url, body);
  const data = respuesta.data;

  // La API devuelve access_token (y refresh_token)
  const { access_token, access, token } = data;
  const finalToken = access_token || access || token;

  if (!finalToken) {
    throw new Error("No se pudo obtener token de login");
  }

  return finalToken;
}







// PRODUCTOS








export async function obtenerProductos() {
  const url = API_CONFIG.ENDPOINTS.PRODUCTS;
  const respuesta = await api.get(url);
  const data = respuesta.data;

  // API paginada: { count, next, previous, results: [...] }
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.results)) return data.results;

  return [];
}

export async function obtenerProductoPorId(id) {
  const url = `${API_CONFIG.ENDPOINTS.PRODUCTS}${id}/`;
  const respuesta = await api.get(url);
  return respuesta.data;
}

export async function crearProducto(datosProducto) {
  const url = API_CONFIG.ENDPOINTS.PRODUCTS;
  const respuesta = await api.post(url, datosProducto);
  return respuesta.data;
}

export async function actualizarProducto(id, datosProducto) {
  const url = `${API_CONFIG.ENDPOINTS.PRODUCTS}${id}/`;
  const respuesta = await api.put(url, datosProducto);
  return respuesta.data;
}

export async function eliminarProducto(id) {
  const url = `${API_CONFIG.ENDPOINTS.PRODUCTS}${id}/`;
  const respuesta = await api.delete(url);
  return respuesta.data;
}
