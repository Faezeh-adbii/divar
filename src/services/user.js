// services/user.js
import api from "configs/api";

const getProfile = async() => {
    try {
        const response = await api.get("user/Whoami");
        return response.data || null;
    } catch (error) {
        // اگر خطای 401 بود، یعنی کاربر لاگین نیست
        if (error.response && error.response.status === 401) {
            console.log("User is not logged in");
            return null;
        }
        // سایر خطاها
        console.error("Error in getProfile:", error);
        throw error;
    }
};
const getPosts = () => api.get("post/my");

const getAllPosts = () => api.get("");


export { getProfile, getPosts, getAllPosts };