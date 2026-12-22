import { useEffect, useMemo, useState } from 'react';
import { Download, Loader2, LogOut, Search, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  SERVICES,
  exportBookingsToCsv,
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
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');

  const adminActive = isStudioAdmin(user);
  const isAdminView = mode === 'admin' && adminActive;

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
        const list = isAdminView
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
  }, [open, user, isAdminView, t.booking.errorGeneric]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.bookingCode.toLowerCase().includes(q) ||
        b.clientName.toLowerCase().includes(q) ||
        b.clientEmail.toLowerCase().includes(q) ||
        b.company.toLowerCase().includes(q)
      );
    });
  }, [bookings, searchQuery, statusFilter]);

  if (!open) return null;

  const getLocalizedServiceName = (serviceId: string, fallback: string) =>
    SERVICES.find((s) => s.id === serviceId)?.name[lang] ?? fallback;

  const handleStatusChange = async (
    booking: BookingRecord,
    nextStatus: BookingStatus,
  ) => {
    setUpdatingId(booking.id);
    setError(null);
    try {
      await updateBookingStatus(booking, nextStatus, isAdminView);
      setBookings((prev) =>
        prev.map((item) =>
          item.id === booking.id ? { ...item, status: nextStatus } : item,
        ),
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'SLOT_ALREADY_BOOKED') {
        setError(t.drawer.slotConflictRestore);
      } else {
        setError(t.booking.errorGeneric);
      }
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

  const filterTabs: Array<{ id: 'all' | BookingStatus; label: string }> = [
    { id: 'all', label: t.drawer.statusAll },
    { id: 'confirmed', label: t.drawer.statusConfirmed },
    { id: 'completed', label: t.drawer.statusCompleted },
    { id: 'cancelled', label: t.drawer.statusCancelled },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={isAdminView ? t.drawer.titleAdmin : t.drawer.titleClient}
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div className="w-full max-w-md bg-white h-full border-s border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {isAdminView ? t.drawer.titleAdmin : t.drawer.titleClient}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {isAdminView ? t.drawer.subtitleAdmin : t.drawer.subtitleClient}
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

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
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

          {/* Search, status filter tabs & CSV export for studio admins */}
          {user && isAdminView && bookings.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.drawer.searchPlaceholder}
                    className="w-full ps-9 pe-3 py-2 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => exportBookingsToCsv(filteredBookings)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.drawer.exportCsvBtn}</span>
                </button>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer nexus-subtle-fade ${
                      statusFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
              {error}
            </p>
          )}

          {user && (
            <div>
              {loading ? (
                <div className="py-10 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                  <span>{t.drawer.loadingState}</span>
                </div>
              ) : filteredBookings.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">{t.drawer.emptyState}</p>
              ) : (
                <ul className="space-y-3">
                  {filteredBookings.map((booking) => (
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
                          {getLocalizedServiceName(booking.serviceId, booking.serviceName)}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                          {formatDateLong(booking.date, lang)} ·{' '}
                          {formatTimeDisplay(booking.time, lang)} PT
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
                        {isAdminView && (
                          <>
                            {booking.status !== 'completed' && (
                              <button
                                type="button"
                                disabled={updatingId === booking.id}
                                onClick={() =>
                                  void handleStatusChange(booking, 'completed')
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
                                  void handleStatusChange(booking, 'confirmed')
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
                              void handleStatusChange(booking, 'cancelled')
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
                      {getLocalizedServiceName(item.serviceId, item.serviceName)}
                    </p>
                    <p className="text-slate-600 tabular-nums">
                      {formatDateLong(item.date, lang)} ·{' '}
                      {formatTimeDisplay(item.time, lang)} PT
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
