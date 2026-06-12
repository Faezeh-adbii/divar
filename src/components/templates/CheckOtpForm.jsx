import React from "react";

function CheckOtpForm({ code, setCode, mobile, setStep }) {

  const submitHandler = (event) => {
    event.preventDefault();
    console.log({ code, mobile });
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
