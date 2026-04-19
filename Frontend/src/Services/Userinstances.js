import axios from "axios" ;

const userApi = axios.create({
    baseURL :  import.meta.env.VITE_BASE_URL || "http://localhost:3000/api/v1",
    
    headers: {
        "Content-Type": "application/json",
    },
});


userApi.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem("Usertoken");
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)

)


export default userApi;