"use client";
import { useState } from "react";
import Register from "./register/Register";
import ThemeToggle from "@/components/common/theme/ThemeToggle";
enum STEPS {
  PHONENUMBER = 0,
  ENTERCODe = 1,
  INFO = 2,
}
const Auth = () => {
  const [step, setStep] = useState(STEPS.PHONENUMBER);
  const onBack = () => {
    setStep((value) => value - 1);
  };
  const onNext = () => {
    setStep((value) => value + 1);
  };

  return (
    <div className="flex h-screen items-center justify-center px-4">
      <div className="absolute left-4 top-4">
        <ThemeToggle />
      </div>
      <Register />
    </div>
  );
};

export default Auth;
