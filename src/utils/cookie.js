//ذخیره کردن کوکی
const setCookie = (tokens) => {
    document.cookie = `accessToken=${tokens.accessToken} ; max-age=${1 * 24 * 60 * 60}`;
    document.cookie = `refreshToken=${tokens.refreshToken} ; max-age=${30 * 24 * 60 * 60}`;
};
//گرفتن کوکی
const getCookie = (cookieName) => {
    const cookie = document.cookie
        .split(";")
        .find((token) => token.trim().startsWith(`${cookieName}=`));

    if (!cookie) return null;

    return cookie.split("=")[1];
};
export { setCookie, getCookie };