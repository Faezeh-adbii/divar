import api from "configs/api";


const getProfile = () => api.get("user/Whoami").then(res => res || false);

export { getProfile };