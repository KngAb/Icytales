import axios, {AxiosError} from "axios";
//Axios instance was created
console.log("API URL:", import.meta.env.VITE_API_URL);
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers:{
        "Content-Type":"application/json",
        Accept: "application/json"
    },
});

//Request Interceptor

api.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem("accessToken");

        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log(
            `sending ${config.method?.toUpperCase()} request to:`,
            config.url
        );
        return config;
    },
    (error) => {
        console.error("Request interceptor error:", error);
        return Promise.reject(error);
  }
);

//Response Interceptor

api.interceptors.response.use(
    (response)=>{
        console.log("Response received:", response.status);
        return response;
    },

    (error)=>{
        if(error.response){
            const status = error.response.status;

            switch(status){
                case 400:
                    console.error("Bad request");
                break;
                case 401:
                    console.error("Unauthorized. Please log in.");
                break;
                case 403:
                    console.error("You do not have permission");
                break;
                case 404:
                    console.error("Resource not found.");
                break;
                case 500:
                    console.error("Internal server error");
                break;
                default:
                    console.error("An unexpected error occured.");
            }
        }else if(error.request){
            console.error("No response received from the server.");
        }else{
            console.error("Request setup error:", error.message)
        }
        return Promise.reject(error);
    }
);
export default api;