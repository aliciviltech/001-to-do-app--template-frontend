import axios from 'axios'

export const apiClient = axios.create({
    // baseURL:'http://localhost:8800/',
    baseURL:'https://001-to-do-app-template-backend.vercel.app/',
    timeout:5000,
    headers:{
        'Content-Type':'application/json'
    }
})