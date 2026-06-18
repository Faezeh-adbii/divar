import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useNavigate } from "react-router-dom";
import { checkOTP } from "services/auth";
import { getProfile } from "src/services/user";
import { setCookie } from "src/utils/cookie";

import styles from "./CheckOtpForm.module.css";

function CheckOtpForm({ code, setCode, mobile, setStep }) {
  const navigate = useNavigate();
  const { refetch } = useQuery(["profile"], getProfile);

  const submitHandler = async (event) => {
    event.preventDefault();

    if (code.length !== 5) return;
    const { error, res } = await checkOTP(mobile, code);

    console.log({ error, res });

    if (res) {
      setCookie(res.data);
      navigate("/");
      refetch();
    }
    if (error) console.log(error.res.data.message);
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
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
      <button onClick={() => setStep(1)} className={styles.backButton}>تغییر شماره موبایل</button>
    </form>
  );
}

export default CheckOtpForm;
