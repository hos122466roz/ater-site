"use client";

import React from "react";
import "./checkout.css";

import {
  ShoppingCart,
  MapPin,
  CreditCard,
  Check,
  LucideIcon,
} from "lucide-react";

type CheckoutStep = {
  id: number;
  title: string;
  icon: LucideIcon;
};

type CheckoutProgressProps = {
  currentStep?: number;
};

const steps: CheckoutStep[] = [
  {
    id: 1,
    title: "سبد خرید",
    icon: ShoppingCart,
  },
  {
    id: 2,
    title: "اطلاعات ارسال",
    icon: MapPin,
  },
  {
    id: 3,
    title: "فاکتور و پرداخت",
    icon: CreditCard,
  },
  {
    id: 4,
    title: "ثبت موفق",
    icon: Check,
  },
];

const CheckoutProgress = ({ currentStep = 1 }: CheckoutProgressProps) => {
  const currentStepData = steps.find((step) => step.id === currentStep);

  return (
    <div className="checkout_progress" dir="rtl">
      {/* Header */}
      <div className="checkout_progress_header">
        <div>
          <span>فرآیند ثبت سفارش</span>

          <h3>{currentStepData?.title}</h3>
        </div>

        <div className="checkout_progress_counter">
          <span className="current">{currentStep}</span>

          <span className="separator">/</span>

          <span>{steps.length}</span>
        </div>
      </div>

      {/* Steps */}
      <div className="checkout_steps">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          const Icon = isCompleted ? Check : step.icon;

          return (
            <React.Fragment key={step.id}>
              <div
                className={`
                  checkout_step
                  ${isActive ? "active" : ""}
                  ${isCompleted ? "completed" : ""}
                `}
              >
                <div className="checkout_step_circle">
                  <Icon size={18} strokeWidth={2.2} />
                </div>

                <span>{step.title}</span>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`
                    checkout_step_line
                    ${currentStep > step.id ? "completed" : ""}
                  `}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutProgress;
