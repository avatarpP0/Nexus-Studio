import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  buildSlotId,
  generateBookingCode,
  type ServicePackage,
} from '../data/studioData';

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled';

export interface BookingRecord {
  id: string;
  bookingCode: string;
  serviceId: ServicePackage['id'];
  serviceName: string;
  date: string;
  time: string;
  timezone: string;
  durationMinutes: number;
  priceUsd: number;
  slotId: string;
  clientName: string;
  clientEmail: string;
  company: string;
  phone: string;
  notes: string;
  ownerUid: string;
  status: BookingStatus;
  createdAt?: Timestamp | string;
}

export interface LocalBookingSummary {
  bookingCode: string;
  serviceId: ServicePackage['id'];
  serviceName: string;
  date: string;
  time: string;
  durationMinutes: number;
  priceUsd: number;
  clientName: string;
  clientEmail: string;
  company: string;
  notes: string;
  createdAtIso: string;
}

const LOCAL_HISTORY_KEY = 'nexus_studio_local_bookings';

export function getLocalBookingHistory(): LocalBookingSummary[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 10) : [];
  } catch {
    return [];
  }
}

export function saveLocalBookingHistory(entry: LocalBookingSummary): void {
  try {
    const existing = getLocalBookingHistory().filter(
      (item) => item.bookingCode !== entry.bookingCode,
    );
    localStorage.setItem(
      LOCAL_HISTORY_KEY,
      JSON.stringify([entry, ...existing].slice(0, 10)),
    );
  } catch {
    // Ignore storage quota errors
  }
}

// Validation mirroring firebase-blueprint.json verbatim
export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export interface CreateBookingInput {
  service: ServicePackage;
  dateKey: string;
  time24: string;
  clientName: string;
  clientEmail: string;
  company: string;
  phone: string;
  notes: string;
}

export async function fetchBookedTimesForDate(dateKey: string): Promise<string[]> {
  const path = 'bookedSlots';
  try {
    const q = query(
      collection(db, path),
      where('date', '==', dateKey),
      where('status', '==', 'booked'),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const data = docSnap.data();
        return typeof data.time === 'string' ? data.time : '';
      })
      .filter(Boolean);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createAtomicBooking(
  input: CreateBookingInput,
): Promise<LocalBookingSummary> {
  const slotId = buildSlotId(input.dateKey, input.time24);
  const bookingDocRef = doc(collection(db, 'bookings'));
  const slotDocRef = doc(db, 'bookedSlots', slotId);
  const bookingCode = generateBookingCode();
  const currentUser = auth.currentUser;
  const ownerUid =
    currentUser && currentUser.emailVerified ? currentUser.uid : 'guest';

  const sanitizedName = input.clientName.trim().slice(0, 100);
  const sanitizedEmail = input.clientEmail.trim().slice(0, 160);
  const sanitizedCompany = input.company.trim().slice(0, 120);
  const sanitizedPhone = input.phone.trim().slice(0, 40);
  const sanitizedNotes = input.notes.trim().slice(0, 1000);
  const timezone = 'America/Los_Angeles (PT)';

  try {
    await runTransaction(db, async (tx) => {
      const existingSlot = await tx.get(slotDocRef);
      if (existingSlot.exists()) {
        throw new Error('SLOT_ALREADY_BOOKED');
      }

      tx.set(slotDocRef, {
        date: input.dateKey,
        time: input.time24,
        serviceId: input.service.id,
        status: 'booked',
        createdAt: serverTimestamp(),
      });

      tx.set(bookingDocRef, {
        bookingCode,
        serviceId: input.service.id,
        serviceName: input.service.name.en.slice(0, 80),
        date: input.dateKey,
        time: input.time24,
        timezone: timezone.slice(0, 64),
        durationMinutes: input.service.durationMinutes,
        priceUsd: input.service.priceUsd,
        slotId,
        clientName: sanitizedName,
        clientEmail: sanitizedEmail,
        company: sanitizedCompany,
        phone: sanitizedPhone,
        notes: sanitizedNotes,
        ownerUid,
        status: 'confirmed',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'SLOT_ALREADY_BOOKED') {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `bookings/${bookingDocRef.id}`);
  }

  const summary: LocalBookingSummary = {
    bookingCode,
    serviceId: input.service.id,
    serviceName: input.service.name.en,
    date: input.dateKey,
    time: input.time24,
    durationMinutes: input.service.durationMinutes,
    priceUsd: input.service.priceUsd,
    clientName: sanitizedName,
    clientEmail: sanitizedEmail,
    company: sanitizedCompany,
    notes: sanitizedNotes,
    createdAtIso: new Date().toISOString(),
  };

  saveLocalBookingHistory(summary);
  return summary;
}

export async function fetchMyBookings(uid: string): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(
      collection(db, path),
      where('ownerUid', '==', uid),
      limit(40),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<BookingRecord, 'id'>),
      }))
      .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllBookingsAdmin(): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(
      collection(db, path),
      orderBy('date', 'desc'),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<BookingRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateBookingStatus(
  booking: Pick<BookingRecord, 'id' | 'date' | 'time' | 'serviceId' | 'slotId'>,
  status: BookingStatus,
  syncSlotAsAdmin = false,
): Promise<void> {
  const path = `bookings/${booking.id}`;
  try {
    if (syncSlotAsAdmin && (status === 'cancelled' || status === 'confirmed')) {
      const bookingRef = doc(db, 'bookings', booking.id);
      const slotRef = doc(db, 'bookedSlots', booking.slotId);
      await runTransaction(db, async (tx) => {
        if (status === 'cancelled') {
          tx.delete(slotRef);
        } else {
          const existingSlot = await tx.get(slotRef);
          if (existingSlot.exists()) {
            throw new Error('SLOT_ALREADY_BOOKED');
          }
          tx.set(slotRef, {
            date: booking.date,
            time: booking.time,
            serviceId: booking.serviceId,
            status: 'booked',
            createdAt: serverTimestamp(),
          });
        }
        tx.update(bookingRef, {
          status,
          updatedAt: serverTimestamp(),
        });
      });
      return;
    }

    await updateDoc(doc(db, 'bookings', booking.id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'SLOT_ALREADY_BOOKED') {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
