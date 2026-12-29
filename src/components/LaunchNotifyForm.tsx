import { useEffect, useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { LAUNCH_DATE_LABEL } from '../config/launch';
import { submitLaunchSignup } from '../services/waitlistService';
import type { WaitlistSource } from '../types/site';
import {
  createWaitlistRecord,
  loadSavedWaitlistEmail,
  saveWaitlistEmailLocally,
  validateWaitlistEmail,
  WAITLIST_UPDATED_EVENT,
} from '../utils/waitlistValidation';

const STUDIO_EMAIL = 'harborlinevisuals@gmail.com';

interface LaunchNotifyFormProps {
  source: WaitlistSource;
  variant?: 'light' | 'dark';
  inputId?: string;
  buttonLabel?: string;
  className?: string;
}

export function LaunchNotifyForm({
  source,
  variant = 'light',
  inputId = `launch-notify-${source}`,
  buttonLabel = 'Notify Me on Launch Day',
  className = '',
}: LaunchNotifyFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedEmail, setSavedEmail] = useState<string | null>(() =>
    loadSavedWaitlistEmail()
  );

  useEffect(() => {
    const handleSync = (event: Event) => {
      const detail = (event as CustomEvent<string | null>).detail;
      setSavedEmail(detail ?? null);
    };
    window.addEventListener(WAITLIST_UPDATED_EVENT, handleSync);
    return () => window.removeEventListener(WAITLIST_UPDATED_EVENT, handleSync);
  }, []);

  const isDark = variant === 'dark';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationError = validateWaitlistEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const record = createWaitlistRecord(email, source);
      await submitLaunchSignup(record);
      saveWaitlistEmailLocally(record.email);
      setSavedEmail(record.email);
      setEmail('');
    } catch {
      setError(
        `We couldn't save your email right now. Please try again or email ${STUDIO_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    saveWaitlistEmailLocally(null);
    setSavedEmail(null);
    setError(null);
  };

  if (savedEmail) {
    return (
      <div
        data-testid={`launch-notify-confirmed-${source}`}
        role="status"
        className={`flex flex-col sm:flex-row sm:items-center gap-3 rounded-md border px-4 py-3 text-sm ${
          isDark
            ? 'border-white/25 bg-white/10 text-white justify-center'
            : 'border-[#102A43]/20 bg-white text-[#102A43]'
        } ${className}`}
      >
        <div className="flex items-start sm:items-center gap-2.5 text-left">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
              isDark ? 'text-[#BCCCDC]' : 'text-[#22543D]'
            }`}
            aria-hidden="true"
          />
          <span className="leading-snug">
            You&apos;re on the list. We&apos;ll email{' '}
            <span className="font-semibold break-all">{savedEmail}</span> on{' '}
            {LAUNCH_DATE_LABEL}.
          </span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className={`text-xs font-medium underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center transition-colors ${
            isDark
              ? 'text-[#BCCCDC] hover:text-white'
              : 'text-[#627D98] hover:text-[#102A43]'
          }`}
        >
          Use another email
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid={`launch-notify-form-${source}`}
      className={`space-y-2 ${className}`}
    >
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor={inputId} className="sr-only">
          Email address for launch-day notification
        </label>
        <input
          id={inputId}
          name="waitlistEmail"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder="you@brokerage.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : `${inputId}-hint`}
          className={`flex-1 min-w-0 px-4 py-3 text-sm rounded-md border transition-colors ${
            isDark
              ? error
                ? 'bg-white text-[#102A43] border-red-400 placeholder:text-[#627D98]/70 focus:border-red-300'
                : 'bg-white text-[#102A43] border-white/80 placeholder:text-[#627D98]/70 focus:border-white'
              : error
              ? 'bg-white text-[#202B35] border-red-600 placeholder:text-[#627D98]/60 focus:border-red-600'
              : 'bg-white text-[#202B35] border-[#C7D2DE] placeholder:text-[#627D98]/60 focus:border-[#102A43]'
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 disabled:opacity-65 disabled:cursor-not-allowed ${
            isDark
              ? 'bg-[#D9E2EC] text-[#102A43] hover:bg-white'
              : 'bg-[#102A43] text-white hover:bg-[#1C3D5A]'
          }`}
        >
          <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isSubmitting ? 'Saving…' : buttonLabel}</span>
        </button>
      </div>

      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          data-testid={`launch-notify-error-${source}`}
          className={`text-xs leading-relaxed ${
            isDark ? 'text-red-200 text-left sm:text-center' : 'text-red-700'
          }`}
        >
          {error}
        </p>
      ) : (
        <p
          id={`${inputId}-hint`}
          className={`text-[11px] leading-relaxed ${
            isDark ? 'text-[#BCCCDC]' : 'text-[#627D98]'
          }`}
        >
          One email when bookings open {LAUNCH_DATE_LABEL}. No spam.
        </p>
      )}
    </form>
  );
}
