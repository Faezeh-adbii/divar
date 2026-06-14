import React from "react";
import { checkOTP } from "../../services/auth";
import { setCookie } from "../../utils/cookie";

function CheckOtpForm({ code, setCode, mobile, setStep }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    if (code.length !== 5) return;
    const { error, res } = await checkOTP(mobile, code);

    console.log({ error, res });

    if (res) {
      setCookie(res.data);
    }
    if (error) console.log(error.res.data.message);
  };

  return (
    <form onSubmit={submitHandler}>
      <p>تایید کد اسم ام اس شده</p>
      <span>کد پیامک شده را به شماره {mobile}وارد کنید</span>
      <label htmlFor="input">کد تایید را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="کد تایید"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button type="submit">ورود</button>
      <button onClick={() => setStep(1)}>تغییر شماره موبایل</button>
    </form>
  );
}

export default CheckOtpForm;
