import api from "../configs/api";


//sendOTP فرستادن شماره موبایل
const sendOtp = async(mobile) => {
    try {
        const res = await api.post("auth/send-otp", { mobile });
        return { res };
    } catch (error) {
        return { error };
    }
};

//checkOTP چک کردن کد

const checkOTP = async(mobile, code) => {
    try {
        const res = await api.post("auth/check-otp", { mobile, code })
        return { res }

    } catch (error) {
        return { error }
    }
}

export { sendOtp, checkOTP };