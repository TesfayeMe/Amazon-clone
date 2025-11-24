import axios from "axios";

const axiosInstance = axios.create({
    //   Local instance of firebase function
    // baseURL: "http://127.0.0.1:5001/e-clone-3dd7a/us-central1/api",
    
    // Deployed version of amazon server on render.com
    baseURL: "https://amazon-api-deploy-txss.onrender.com/"

});

export {axiosInstance}