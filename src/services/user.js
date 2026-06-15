import api from "configs/api";


const getProfile = () => api.get("user/Whoami");

export { getProfile };