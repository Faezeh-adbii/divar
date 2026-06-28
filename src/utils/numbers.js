//تبدیل عدد انگلیسی به فارسی
const e2p = (s) => s.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹" [d]);

//تبدیل فارسی به انگلیسی
const p2e = (s) =>
    s.toString().replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

//تبدیل eng به farsi و سه تا سه تا فاصله میگذارد
const sp = (number) => {
    const seperatedNumber = number
        .toString()
        .match(/(\d+?)(?=(\d{3})+(?!\d)|$)/g);
    const joinedNumber = seperatedNumber.join(",");
    return e2p(joinedNumber);
};

export { e2p, p2e, sp };