import { useEffect, useState } from 'react';
import { Loader2, LogOut, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  formatDateLong,
  formatPrice,
  formatTimeDisplay,
  type Language,
} from '../data/studioData';
import type { Translations } from '../lib/i18n';
import {
  isStudioAdmin,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import {
  fetchAllBookingsAdmin,
  fetchMyBookings,
  getLocalBookingHistory,
  updateBookingStatus,
  type BookingRecord,
  type BookingStatus,
  type LocalBookingSummary,
} from '../services/bookingService';

interface BookingsDrawerProps {
  open: boolean;
  mode: 'client' | 'admin';
  lang: Language;
  t: Translations;
  user: User | null;
  localRefreshKey: number;
  onClose: () => void;
}

export function BookingsDrawer({
  open,
  mode,
  lang,
  t,
  user,
  localRefreshKey,
  onClose,
}: BookingsDrawerProps) {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [localHistory, setLocalHistory] = useState<LocalBookingSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const adminActive = isStudioAdmin(user);

  useEffect(() => {
    if (!open) return;
    setLocalHistory(getLocalBookingHistory());
  }, [open, localRefreshKey]);

  useEffect(() => {
    if (!open || !user) {
      setBookings([]);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const list =
          mode === 'admin' && adminActive
            ? await fetchAllBookingsAdmin()
            : await fetchMyBookings(user.uid);
        if (!cancelled) setBookings(list);
      } catch {
        if (!cancelled) setError(t.booking.errorGeneric);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [open, user, mode, adminActive, t.booking.errorGeneric]);

  if (!open) return null;

  const handleStatusChange = async (id: string, nextStatus: BookingStatus) => {
    setUpdatingId(id);
    setError(null);
    try {
      await updateBookingStatus(id, nextStatus);
      setBookings((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)),
      );
    } catch {
      setError(t.booking.errorGeneric);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusLabel = (status: BookingStatus) => {
    if (status === 'completed') return t.drawer.statusCompleted;
    if (status === 'cancelled') return t.drawer.statusCancelled;
    return t.drawer.statusConfirmed;
  };

  const getStatusColor = (status: BookingStatus) => {
    if (status === 'completed') return 'text-blue-700';
    if (status === 'cancelled') return 'text-slate-400';
    return 'text-emerald-700';
  };

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch {
      setError(t.booking.errorGeneric);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'admin' ? t.drawer.titleAdmin : t.drawer.titleClient}
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div className="w-full max-w-md bg-white h-full border-s border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {mode === 'admin' && adminActive
                ? t.drawer.titleAdmin
                : t.drawer.titleClient}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {mode === 'admin' && adminActive
                ? t.drawer.subtitleAdmin
                : t.drawer.subtitleClient}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawer.closeBtn}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Auth block */}
          {!user ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.drawer.signInPrompt}
              </p>
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="mt-3 px-4 py-2 text-xs font-semibold text-white nexus-accent-gradient rounded-lg cursor-pointer min-h-[40px]"
              >
                {t.drawer.signInBtn}
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {user.displayName || user.email}
                </p>
                <p className="text-xs text-slate-500 truncate" dir="ltr">
                  {user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.drawer.signOutBtn}</span>
              </button>
            </div>
          )}

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
              {error}
            </p>
          )}

          {/* Synced Firestore Bookings */}
          {user && (
            <div>
              {loading ? (
                <div className="py-10 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                  <span>{t.drawer.loadingState}</span>
                </div>
              ) : bookings.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">{t.drawer.emptyState}</p>
              ) : (
                <ul className="space-y-3">
                  {bookings.map((booking) => (
                    <li
                      key={booking.id}
                      className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono tabular-nums text-slate-500" dir="ltr">
                          {booking.bookingCode}
                        </span>
                        <span className={`font-semibold ${getStatusColor(booking.status)}`}>
                          {getStatusLabel(booking.status)}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {booking.serviceName}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                          {formatDateLong(booking.date, lang)} ·{' '}
                          {formatTimeDisplay(booking.time, lang)}
                        </p>
                      </div>

                      <div className="text-xs text-slate-500 space-y-0.5 pt-2 border-t border-slate-100">
                        <p className="text-slate-700 font-medium">{booking.clientName}</p>
                        <p dir="ltr">{booking.clientEmail}</p>
                        {booking.company && <p>{booking.company}</p>}
                        {booking.notes && (
                          <p className="pt-1 text-slate-600">{booking.notes}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        {mode === 'admin' && adminActive && (
                          <>
                            {booking.status !== 'completed' && (
                              <button
                                type="button"
                                disabled={updatingId === booking.id}
                                onClick={() =>
                                  void handleStatusChange(booking.id, 'completed')
                                }
                                className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md cursor-pointer"
                              >
                                {t.drawer.completeAction}
                              </button>
                            )}
                            {booking.status === 'cancelled' && (
                              <button
                                type="button"
                                disabled={updatingId === booking.id}
                                onClick={() =>
                                  void handleStatusChange(booking.id, 'confirmed')
                                }
                                className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                              >
                                {t.drawer.reopenAction}
                              </button>
                            )}
                          </>
                        )}
                        {booking.status === 'confirmed' && (
                          <button
                            type="button"
                            disabled={updatingId === booking.id}
                            onClick={() =>
                              void handleStatusChange(booking.id, 'cancelled')
                            }
                            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-md cursor-pointer"
                          >
                            {t.drawer.cancelAction}
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Local device history for instant guest lookup */}
          {localHistory.length > 0 && (
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-3">
                {t.drawer.localHistoryTitle}
              </p>
              <ul className="space-y-3">
                {localHistory.map((item) => (
                  <li
                    key={item.bookingCode}
                    className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-slate-600 tabular-nums" dir="ltr">
                        {item.bookingCode}
                      </span>
                      <span className="font-semibold text-slate-800 tabular-nums">
                        {formatPrice(item.priceUsd, lang)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">
                      {item.serviceName}
                    </p>
                    <p className="text-slate-600 tabular-nums">
                      {formatDateLong(item.date, lang)} ·{' '}
                      {formatTimeDisplay(item.time, lang)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
