import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Printer,
  RefreshCw,
} from 'lucide-react';
import {
  AVAILABLE_TIME_SLOTS,
  SERVICES,
  TIMEZONE_OPTIONS,
  downloadIcsFile,
  formatDateLong,
  formatPrice,
  formatSlotForTimezone,
  toDateKey,
  type Language,
  type ServicePackage,
} from '../data/studioData';
import type { Translations } from '../lib/i18n';
import {
  EMAIL_REGEX,
  createAtomicBooking,
  fetchBookedTimesForDate,
  type LocalBookingSummary,
} from '../services/bookingService';
import { BookingCalendar } from './BookingCalendar';

interface BookingWidgetProps {
  lang: Language;
  t: Translations;
  selectedService: ServicePackage | null;
  onSelectService: (service: ServicePackage) => void;
  externalStepTrigger: number;
  onBookingCreated: (summary: LocalBookingSummary) => void;
}

function getNextAvailableWeekday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  // Start from tomorrow so same-day last-minute slots aren't awkward
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

export function BookingWidget({
  lang,
  t,
  selectedService,
  onSelectService,
  externalStepTrigger,
  onBookingCreated,
}: BookingWidgetProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [viewMonth, setViewMonth] = useState<Date>(() => getNextAvailableWeekday());
  const [selectedDateKey, setSelectedDateKey] = useState<string>(() =>
    toDateKey(getNextAvailableWeekday()),
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedTimezone, setSelectedTimezone] = useState<string>('PT');
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotLoadError, setSlotLoadError] = useState<string | null>(null);

  // Contact details state
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Confirmation state
  const [confirmation, setConfirmation] = useState<LocalBookingSummary | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const loadAvailability = useCallback(async (dateKey: string) => {
    setLoadingSlots(true);
    setSlotLoadError(null);
    try {
      const taken = await fetchBookedTimesForDate(dateKey);
      setBookedTimes(taken);
      setSelectedTime((prev) => (prev && taken.includes(prev) ? null : prev));
    } catch {
      setBookedTimes([]);
      setSlotLoadError(t.booking.errorGeneric);
    } finally {
      setLoadingSlots(false);
    }
  }, [t.booking.errorGeneric]);

  // Load availability when visiting step 2 or changing date
  useEffect(() => {
    if (step === 2 && selectedDateKey) {
      void loadAvailability(selectedDateKey);
    }
  }, [step, selectedDateKey, loadAvailability]);

  // Jump straight to step 2 when user picks a package from the landing page
  useEffect(() => {
    if (externalStepTrigger > 0 && selectedService) {
      setConfirmation(null);
      setStep(2);
    }
  }, [externalStepTrigger, selectedService]);

  const openSlotsCount = AVAILABLE_TIME_SLOTS.filter(
    (slot) => !bookedTimes.includes(slot),
  ).length;

  const steps = [
    { num: 1 as const, label: t.booking.stepService },
    { num: 2 as const, label: t.booking.stepDateTime },
    { num: 3 as const, label: t.booking.stepDetails },
    { num: 4 as const, label: t.booking.stepConfirm },
  ];

  const handleStepClick = (target: 1 | 2 | 3 | 4) => {
    if (step === 4) return;
    if (target === 1) setStep(1);
    if (target === 2 && selectedService) setStep(2);
    if (target === 3 && selectedService && selectedDateKey && selectedTime) setStep(3);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!selectedService || !selectedDateKey || !selectedTime) {
      setStep(1);
      return;
    }

    if (clientName.trim().length < 2) {
      setFormError(t.booking.errorRequiredName);
      return;
    }

    if (!EMAIL_REGEX.test(clientEmail.trim())) {
      setFormError(t.booking.errorInvalidEmail);
      return;
    }

    setSubmitting(true);
    try {
      const summary = await createAtomicBooking({
        service: selectedService,
        dateKey: selectedDateKey,
        time24: selectedTime,
        clientName,
        clientEmail,
        company,
        phone,
        notes,
      });
      setConfirmation(summary);
      onBookingCreated(summary);
      setStep(4);
    } catch (error) {
      if (error instanceof Error && error.message === 'SLOT_ALREADY_BOOKED') {
        setFormError(t.booking.errorSlotConflict);
        await loadAvailability(selectedDateKey);
        setSelectedTime(null);
        setStep(2);
      } else {
        setFormError(t.booking.errorGeneric);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.bookingCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setSelectedTime(null);
    setClientName('');
    setClientEmail('');
    setCompany('');
    setPhone('');
    setNotes('');
    setFormError(null);
    setStep(1);
  };

  const ForwardArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <section
      id="booking"
      className="nexus-booking-wash py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-700 mb-3">
            {t.booking.kicker}
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.45rem)] font-bold tracking-[-0.025em] leading-[1.15] text-slate-900">
            {t.booking.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
            {t.booking.subheading}
          </p>
        </div>

        {/* Stepper bar */}
        <ol
          aria-label="Booking progress"
          className="mt-10 grid grid-cols-4 gap-2 sm:gap-4 border-b border-slate-200 pb-5"
        >
          {steps.map((s) => {
            const isActive = step === s.num;
            const isDone = step > s.num;
            const isClickable =
              step !== 4 &&
              (s.num === 1 ||
                (s.num === 2 && Boolean(selectedService)) ||
                (s.num === 3 &&
                  Boolean(selectedService && selectedDateKey && selectedTime)));

            return (
              <li key={s.num}>
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => handleStepClick(s.num)}
                  className={`w-full flex items-center gap-2.5 text-start nexus-subtle-fade focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1 ${
                    isClickable ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full text-xs font-semibold tabular-nums flex items-center justify-center shrink-0 nexus-subtle-fade ${
                      isActive
                        ? 'nexus-accent-gradient text-white'
                        : isDone
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-white text-slate-400 border border-slate-200'
                    }`}
                  >
                    {isDone ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </span>
                  <span
                    className={`text-xs sm:text-sm truncate ${
                      isActive
                        ? 'font-semibold text-slate-900'
                        : isDone
                          ? 'font-medium text-slate-700'
                          : 'text-slate-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Main interactive panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Step Panel */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="nexus-step-enter">
                <h3 className="text-lg font-semibold text-slate-900">
                  {t.booking.selectServicePrompt}
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((service) => {
                    const active = selectedService?.id === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onSelectService(service)}
                        aria-pressed={active}
                        className={`text-start p-5 rounded-xl border nexus-subtle-fade cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          active
                            ? 'border-blue-600 bg-blue-50/45'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-mono tabular-nums">{service.number}.</span>
                          <span className="tabular-nums">
                            {service.durationMinutes} {t.services.minutesUnit}
                          </span>
                        </div>
                        <p className="mt-2.5 text-base font-semibold text-slate-900">
                          {service.name[lang]}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                          {service.description[lang]}
                        </p>
                        <p className="mt-4 text-sm font-bold text-slate-900 tabular-nums">
                          {formatPrice(service.priceUsd, lang)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    disabled={!selectedService}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white nexus-accent-gradient rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>{t.booking.continueBtn}</span>
                    <ForwardArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="nexus-step-enter">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7">
                    <p className="text-sm font-semibold text-slate-900 mb-3">
                      {t.booking.pickDateLabel}
                    </p>
                    <BookingCalendar
                      lang={lang}
                      viewMonth={viewMonth}
                      selectedDateKey={selectedDateKey}
                      onChangeMonth={setViewMonth}
                      onSelectDate={(key) => {
                        setSelectedDateKey(key);
                        setSelectedTime(null);
                      }}
                    />
                    <p className="mt-3 text-xs text-slate-500">
                      {t.booking.weekendNotice}
                    </p>
                  </div>

                  <div className="md:col-span-5 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-sm font-semibold text-slate-900">
                        {t.booking.pickTimeLabel}
                      </p>
                      {!loadingSlots && (
                        <span className="text-xs text-slate-500 tabular-nums">
                          {openSlotsCount} {t.booking.availableCountSuffix}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-500 mb-3">
                      {formatDateLong(selectedDateKey, lang)}
                    </p>

                    <div className="mb-3">
                      <label
                        htmlFor="nexus-timezone-select"
                        className="sr-only"
                      >
                        {t.booking.timezoneLabel}
                      </label>
                      <select
                        id="nexus-timezone-select"
                        value={selectedTimezone}
                        onChange={(e) => setSelectedTimezone(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer min-h-[38px]"
                      >
                        {TIMEZONE_OPTIONS.map((tz) => (
                          <option key={tz.id} value={tz.id}>
                            {tz.label[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {loadingSlots ? (
                      <div className="flex-1 min-h-[200px] border border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 text-xs text-slate-500 bg-slate-50/60">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                        <span>{t.booking.loadingSlots}</span>
                      </div>
                    ) : slotLoadError ? (
                      <div className="flex-1 min-h-[200px] border border-red-200 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-3 bg-red-50/40">
                        <p className="text-xs text-red-700">{slotLoadError}</p>
                        <button
                          type="button"
                          onClick={() => void loadAvailability(selectedDateKey)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 hover:text-blue-700 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Retry</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {AVAILABLE_TIME_SLOTS.map((slot) => {
                          const isBooked = bookedTimes.includes(slot);
                          const isSelected = selectedTime === slot;

                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => setSelectedTime(slot)}
                              aria-pressed={isSelected}
                              className={`w-full px-4 py-3 rounded-xl border text-sm flex items-center justify-between nexus-subtle-fade min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                                isSelected
                                  ? 'nexus-accent-gradient border-transparent text-white font-semibold cursor-pointer'
                                  : isBooked
                                    ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                                    : 'bg-white border-slate-200 text-slate-800 font-medium hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer'
                              }`}
                            >
                              <span className="tabular-nums">
                                {formatSlotForTimezone(slot, selectedTimezone, lang)}
                              </span>
                              {isBooked && (
                                <span className="text-[11px] no-underline font-normal text-slate-400">
                                  {t.booking.slotTakenLabel}
                                </span>
                              )}
                              {isSelected && <Check className="w-4 h-4" />}
                            </button>
                          );
                        })}

                        {openSlotsCount === 0 && (
                          <p className="pt-2 text-xs text-amber-700">
                            {t.booking.noSlotsLeft}
                          </p>
                        )}
                      </div>
                    )}

                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>
                        {TIMEZONE_OPTIONS.find((tz) => tz.id === selectedTimezone)?.label[lang] ??
                          t.booking.timezoneNote}
                      </span>
                    </p>
                  </div>
                </div>

                {formError && (
                  <p className="mt-5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    {formError}
                  </p>
                )}

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[44px]"
                  >
                    <BackArrow className="w-4 h-4" />
                    <span>{t.booking.backBtn}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!selectedTime}
                    onClick={() => {
                      setFormError(null);
                      setStep(3);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white nexus-accent-gradient rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>{t.booking.continueBtn}</span>
                    <ForwardArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Contact Details */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="nexus-step-enter" noValidate>
                <h3 className="text-lg font-semibold text-slate-900">
                  {t.booking.detailsHeading}
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="nexus-client-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.booking.fullNameLabel} *
                    </label>
                    <input
                      id="nexus-client-name"
                      type="text"
                      required
                      maxLength={100}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={t.booking.fullNamePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nexus-client-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.booking.emailLabel} *
                    </label>
                    <input
                      id="nexus-client-email"
                      type="email"
                      required
                      maxLength={160}
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder={t.booking.emailPlaceholder}
                      dir="ltr"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nexus-client-company"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.booking.companyLabel}{' '}
                      <span className="text-slate-400 font-normal">
                        ({t.booking.optionalTag})
                      </span>
                    </label>
                    <input
                      id="nexus-client-company"
                      type="text"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.booking.companyPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nexus-client-phone"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.booking.phoneLabel}{' '}
                      <span className="text-slate-400 font-normal">
                        ({t.booking.optionalTag})
                      </span>
                    </label>
                    <input
                      id="nexus-client-phone"
                      type="tel"
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.booking.phonePlaceholder}
                      dir="ltr"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 min-h-[44px]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="nexus-client-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      {t.booking.notesLabel}{' '}
                      <span className="text-slate-400 font-normal">
                        ({t.booking.optionalTag})
                      </span>
                    </label>
                    <textarea
                      id="nexus-client-notes"
                      rows={4}
                      maxLength={1000}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-y"
                    />
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="mt-5 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                  >
                    {formError}
                  </p>
                )}

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer min-h-[44px]"
                  >
                    <BackArrow className="w-4 h-4" />
                    <span>{t.booking.backBtn}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white nexus-accent-gradient rounded-lg disabled:opacity-60 cursor-pointer min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{submitting ? t.booking.submittingBtn : t.booking.confirmBtn}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Instant Booking Confirmation */}
            {step === 4 && confirmation && (
              <div className="nexus-step-enter py-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {t.booking.confirmationTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-lg">
                      {t.booking.confirmationSubtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-7 p-5 rounded-xl bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/40 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">{t.booking.referenceLabel}</p>
                    <p
                      dir="ltr"
                      className="mt-1 text-lg font-mono font-medium text-slate-900 tabular-nums"
                    >
                      {confirmation.bookingCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopyCode()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer min-h-[40px]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{t.booking.copiedCodeBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span>{t.booking.copyCodeBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-slate-100 pt-6">
                  <div>
                    <dt className="text-xs text-slate-500">{t.booking.summaryService}</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {selectedService ? selectedService.name[lang] : confirmation.serviceName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t.booking.summaryDate}</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {formatDateLong(confirmation.date, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t.booking.summaryTime}</dt>
                    <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                      {formatSlotForTimezone(confirmation.time, selectedTimezone, lang)} ·{' '}
                      {selectedTimezone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t.booking.emailLabel}</dt>
                    <dd className="mt-1 font-medium text-slate-900 break-all" dir="ltr">
                      {confirmation.clientEmail}
                    </dd>
                  </div>
                </dl>

                <div className="nexus-no-print mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile({
                        bookingCode: confirmation.bookingCode,
                        serviceName: confirmation.serviceName,
                        dateKey: confirmation.date,
                        time24: confirmation.time,
                        durationMinutes: confirmation.durationMinutes,
                        clientName: confirmation.clientName,
                        notes: confirmation.notes,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white nexus-accent-gradient rounded-lg cursor-pointer min-h-[44px]"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>{t.booking.downloadIcsBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer min-h-[44px]"
                  >
                    <Printer className="w-4 h-4 text-slate-500" />
                    <span>{t.booking.printBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer min-h-[44px]"
                  >
                    <span>{t.booking.bookAnotherBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right-hand Summary Column */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 lg:sticky lg:top-24">
            <h3 className="text-sm font-semibold text-slate-900 pb-4 border-b border-slate-100">
              {t.booking.summaryTitle}
            </h3>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs text-slate-500">{t.booking.summaryService}</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {selectedService ? selectedService.name[lang] : t.booking.notSelected}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">{t.booking.summaryDate}</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {selectedDateKey
                    ? formatDateLong(selectedDateKey, lang)
                    : t.booking.notSelected}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">{t.booking.summaryTime}</dt>
                <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                  {selectedTime
                    ? `${formatSlotForTimezone(selectedTime, selectedTimezone, lang)} · ${selectedTimezone}`
                    : t.booking.notSelected}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500">{t.booking.summaryDuration}</dt>
                <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                  {selectedService
                    ? `${selectedService.durationMinutes} ${t.services.minutesUnit}`
                    : '—'}
                </dd>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <dt className="text-xs font-medium text-slate-500">
                  {t.booking.summaryFee}
                </dt>
                <dd className="text-lg font-bold text-slate-900 tabular-nums">
                  {selectedService ? formatPrice(selectedService.priceUsd, lang) : '—'}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
