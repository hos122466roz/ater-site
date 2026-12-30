"use client";
import { AlertCircle, RefreshCw } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

const ErrorState = ({
  title = "خطا در دریافت اطلاعات",
  message = "متأسفانه دریافت اطلاعات با مشکل مواجه شد.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-primary/25 bg-bg-card px-6 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-bg-surface">
        <AlertCircle size={32} className="text-primary" />
      </div>

      <h2 className="mb-2 text-xl font-semibold text-text-primary">{title}</h2>

      <p className="mb-6 max-w-md text-sm text-text-muted">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-bg-secondary transition hover:opacity-90"
        >
          <RefreshCw size={17} />
          تلاش مجدد
        </button>
      )}
    </div>
  );
};

export default ErrorState;
