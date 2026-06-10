import { useState } from "react";

import SendOtpForm from "../components/templates/sendotpForm";
import CheckOtpForm from "../components/templates/CheckotpForm";


function AuthPage(){ 
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  
  return (
    <div>
      {step == 1 && <SendOtpForm />}
      {step == 2 && <CheckOtpForm />}
    </div>
  );
}

export default AuthPage;
