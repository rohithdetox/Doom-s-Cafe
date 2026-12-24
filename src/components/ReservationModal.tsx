import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import type { ReservationData } from '../types';
import { LUXURY_EASE } from '../animations/variants';

interface ReservationModalProps {
  open: boolean;
  initialDrink?: string;
  onClose: () => void;
}

const DEFAULT_FORM: ReservationData = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '18:30',
  guests: '2',
  seating: 'Indoor Lounge',
  notes: '',
};

export function ReservationModal({ open, initialDrink, onClose }: ReservationModalProps) {
  const [form, setForm] = useState<ReservationData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<ReservationData>>({});
  const [confirmed, setConfirmed] = useState<ReservationData | null>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setConfirmed(null);
      setErrors({});
      if (initialDrink) {
        setForm((prev) => ({
          ...prev,
          notes: `Looking forward to trying: ${initialDrink}`,
        }));
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, initialDrink]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const validate = (): boolean => {
    const next: Partial<ReservationData> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Full name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email is required.';
    }
    if (!form.date) {
      next.date = 'Please pick a preferred date.';
    }
    if (!form.time) {
      next.time = 'Please choose a time.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setConfirmed({ ...form });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-[#0d0a08]/88 p-4 backdrop-blur-lg sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-xl rounded-sm border border-[#D8C3A5]/22 bg-[#1c1512] p-7 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reservation modal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#151311]/70 text-[#F5EBDD] transition-colors hover:border-[#B77B45] hover:text-[#B77B45]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[10px] uppercase tracking-[0.32em] text-[#B77B45]">
              Table Request · Demo Preview
            </p>
            <h2
              id="reserve-modal-title"
              className="mt-1.5 font-serif text-3xl font-medium text-[#F5EBDD] sm:text-4xl"
            >
              Reserve a Table
            </h2>

            {confirmed ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-7 space-y-5 rounded-sm border border-[#B77B45]/45 bg-[#24150F]/80 p-6"
                role="status"
              >
                <CheckCircle2 className="h-9 w-9 text-[#B77B45]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F5EBDD]">
                    Demo Reservation Confirmed
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#D8C3A5]/85">
                    Thank you, <span className="text-[#F5EBDD]">{confirmed.name}</span>. Your
                    request for <span className="text-[#F5EBDD]">{confirmed.guests} guest(s)</span>{' '}
                    on <span className="text-[#F5EBDD]">{confirmed.date}</span> at{' '}
                    <span className="text-[#F5EBDD]">{confirmed.time}</span> ({confirmed.seating})
                    was validated locally.
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#B77B45]/90">
                    Note: No real table has been booked — this is a front-end demo only.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(DEFAULT_FORM);
                    onClose();
                  }}
                  className="rounded-full bg-[#B77B45] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#151311] transition-colors hover:bg-[#F5EBDD]"
                >
                  Return to Site
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3.5 py-2.5 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 focus:border-[#B77B45] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#e39b6d]">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]"
                    >
                      Email *
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3.5 py-2.5 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 focus:border-[#B77B45] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#e39b6d]">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]"
                    >
                      <Calendar className="h-3 w-3 text-[#B77B45]" aria-hidden="true" /> Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3 py-2.5 text-sm text-[#F5EBDD] focus:border-[#B77B45] focus:outline-none"
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs text-[#e39b6d]">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]"
                    >
                      <Clock className="h-3 w-3 text-[#B77B45]" aria-hidden="true" /> Time *
                    </label>
                    <input
                      id="res-time"
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3 py-2.5 text-sm text-[#F5EBDD] focus:border-[#B77B45] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]"
                    >
                      <Users className="h-3 w-3 text-[#B77B45]" aria-hidden="true" /> Guests
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3 py-2.5 text-sm text-[#F5EBDD] focus:border-[#B77B45] focus:outline-none"
                    >
                      {['1', '2', '3', '4', '5', '6+'].map((n) => (
                        <option key={n} value={n} className="bg-[#151311]">
                          {n} {n === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-seating"
                    className="block text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]"
                  >
                    Preferred Seating
                  </label>
                  <select
                    id="res-seating"
                    value={form.seating}
                    onChange={(e) => setForm({ ...form, seating: e.target.value })}
                    className="mt-1.5 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3.5 py-2.5 text-sm text-[#F5EBDD] focus:border-[#B77B45] focus:outline-none"
                  >
                    <option value="Indoor Lounge" className="bg-[#151311]">
                      Indoor Lounge
                    </option>
                    <option value="Slow Pour-Over Bar" className="bg-[#151311]">
                      Slow Pour-Over Bar
                    </option>
                    <option value="Quiet Reading Corner" className="bg-[#151311]">
                      Quiet Reading Corner
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-[10px] uppercase tracking-[0.24em] text-[#D8C3A5]"
                  >
                    Special Notes (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Window light, celebrating something, preferred roast..."
                    className="mt-1.5 w-full resize-none rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/75 px-3.5 py-2.5 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 focus:border-[#B77B45] focus:outline-none"
                  />
                </div>

                <p className="text-[11px] leading-relaxed text-[#D8C3A5]/60">
                  This is a fictional concept website. Submitting demonstrates client-side
                  validation and confirmation feedback without sending data to a backend.
                </p>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#B77B45] py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#151311] transition-colors hover:bg-[#F5EBDD]"
                >
                  Confirm Demo Request
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
