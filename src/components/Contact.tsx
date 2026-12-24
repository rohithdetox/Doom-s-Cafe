import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  AlertCircle,
} from 'lucide-react';
import type { ContactData } from '../types';
import { VIEWPORT_ONCE, fadeUpVariant, lineRevealVariant } from '../animations/variants';

const INITIAL_FORM: ContactData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<ContactData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ContactData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<ContactData> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Please write at least 12 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#1a1410] py-28 sm:py-36"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B77B45]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0}
            className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-[#B77B45]"
          >
            <span className="h-px w-10 bg-[#B77B45]/70" aria-hidden="true" />
            <span>Visit &amp; Connect</span>
          </motion.div>

          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.0] text-[#F5EBDD]"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={lineRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.08}
              >
                FIND YOUR
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block italic text-[#D8C3A5]"
                variants={lineRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.2}
              >
                TABLE.
              </motion.span>
            </span>
          </h2>
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.28}
            className="mt-4 text-xs uppercase tracking-[0.2em] text-[#B77B45]/90"
          >
            * Placeholder contact details &amp; demo form — no real business connected
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Info Cards & Stylized Map Placeholder */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.14}
            className="space-y-8 lg:col-span-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="card-luxury flex items-start gap-4 rounded-sm p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B77B45]/40 bg-[#24150F]">
                  <MapPin className="h-4 w-4 text-[#B77B45]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B77B45]">
                    Address (Placeholder)
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#F5EBDD]">
                    [Street Number &amp; Name], [Arts District]
                    <br />
                    [City, State — PIN Placeholder]
                  </p>
                </div>
              </div>

              <div className="card-luxury flex items-start gap-4 rounded-sm p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B77B45]/40 bg-[#24150F]">
                  <Phone className="h-4 w-4 text-[#B77B45]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B77B45]">
                    Phone (Placeholder)
                  </p>
                  <p className="mt-1 text-sm text-[#F5EBDD]">+91 00000 00000 (Sample)</p>
                </div>
              </div>

              <div className="card-luxury flex items-start gap-4 rounded-sm p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B77B45]/40 bg-[#24150F]">
                  <Mail className="h-4 w-4 text-[#B77B45]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B77B45]">
                    Email (Placeholder)
                  </p>
                  <p className="mt-1 text-sm text-[#F5EBDD]">hello@example-dooms-cafe.invalid</p>
                </div>
              </div>

              <div className="card-luxury flex items-start gap-4 rounded-sm p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B77B45]/40 bg-[#24150F]">
                  <Clock className="h-4 w-4 text-[#B77B45]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B77B45]">
                    Opening Hours (Sample)
                  </p>
                  <p className="mt-1 text-sm text-[#F5EBDD]">Mon – Fri: 08:00 AM — 10:30 PM</p>
                  <p className="text-sm text-[#D8C3A5]/80">Sat – Sun: 09:00 AM — 11:30 PM</p>
                </div>
              </div>
            </div>

            {/* Social Placeholder Links */}
            <div className="flex items-center gap-4 pt-1">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]/65">
                Follow (Demo)
              </span>
              {[
                { label: 'Instagram (Placeholder)', icon: Instagram, href: '#contact' },
                { label: 'Facebook (Placeholder)', icon: Facebook, href: '#contact' },
                { label: 'Twitter / X (Placeholder)', icon: Twitter, href: '#contact' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    setSubmitted(false);
                    setForm((prev) => ({
                      ...prev,
                      subject: prev.subject || 'Social Media Inquiry',
                    }));
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#24150F]/80 text-[#D8C3A5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B77B45] hover:bg-[#B77B45] hover:text-[#151311]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Stylized Map Placeholder */}
            <div
              className="relative h-52 w-full overflow-hidden rounded-sm border border-[#D8C3A5]/20 bg-[#151311]"
              aria-label="Stylized cafe location map placeholder"
            >
              {/* Architectural grid streets SVG */}
              <svg
                viewBox="0 0 600 260"
                className="h-full w-full opacity-55"
                fill="none"
                aria-hidden="true"
              >
                <rect width="600" height="260" fill="#181310" />
                <path d="M0 70 L600 100" stroke="#493023" strokeWidth="1.5" />
                <path d="M0 165 L600 140" stroke="#493023" strokeWidth="3" />
                <path d="M0 215 L600 230" stroke="#493023" strokeWidth="1" />
                <path d="M120 0 L150 260" stroke="#493023" strokeWidth="1.5" />
                <path d="M290 0 L305 260" stroke="#B77B45" strokeOpacity="0.4" strokeWidth="2.5" />
                <path d="M460 0 L435 260" stroke="#493023" strokeWidth="1.5" />
                <circle cx="300" cy="148" r="46" stroke="#B77B45" strokeOpacity="0.22" />
                <circle cx="300" cy="148" r="24" stroke="#B77B45" strokeOpacity="0.45" />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B77B45] bg-[#24150F] shadow-[0_0_28px_rgba(183,123,69,0.55)]">
                  <MapPin className="h-5 w-5 text-[#B77B45]" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-[#D8C3A5]/25 bg-[#151311]/90 px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-[#F5EBDD] backdrop-blur-sm">
                  Map Placeholder — Doom&apos;s Cafe
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.22}
            className="card-luxury rounded-sm p-7 sm:p-10 lg:col-span-7"
          >
            <h3 className="font-serif text-3xl font-medium text-[#F5EBDD]">Send a Note</h3>
            <p className="mt-2 text-sm font-light text-[#D8C3A5]/78">
              Questions about private tastings, beans, or our menu? Leave a message below. This is
              a client-side demo form; submissions stay locally in your browser.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 flex flex-col items-start gap-4 rounded-sm border border-[#B77B45]/45 bg-[#24150F]/80 p-7"
                role="status"
              >
                <CheckCircle2 className="h-8 w-8 text-[#B77B45]" aria-hidden="true" />
                <div>
                  <h4 className="font-serif text-2xl text-[#F5EBDD]">
                    Demo Message Captured
                  </h4>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#D8C3A5]/85">
                    Thank you for trying the Doom&apos;s Cafe contact form. Because this website
                    is a front-end showcase with no backend server, your message was validated
                    locally and was not sent to a real business.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-full border border-[#B77B45]/60 px-5 py-2 text-[11px] uppercase tracking-[0.22em] text-[#F5EBDD] transition-colors hover:bg-[#B77B45] hover:text-[#151311]"
                >
                  Write Another Note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aarav Mehta"
                      className="mt-2 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/70 px-4 py-3 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 transition-colors focus:border-[#B77B45] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#e39b6d]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/70 px-4 py-3 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 transition-colors focus:border-[#B77B45] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[#e39b6d]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Private tasting, beans inquiry, or general hello"
                    className="mt-2 w-full rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/70 px-4 py-3 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 transition-colors focus:border-[#B77B45] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#e39b6d]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] uppercase tracking-[0.26em] text-[#D8C3A5]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what brings you to Doom's Cafe..."
                    className="mt-2 w-full resize-none rounded-sm border border-[#D8C3A5]/20 bg-[#151311]/70 px-4 py-3 text-sm text-[#F5EBDD] placeholder-[#D8C3A5]/35 transition-colors focus:border-[#B77B45] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#e39b6d]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-[11px] text-[#D8C3A5]/55">
                    Demo mode · Client-side validation only
                  </span>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#B77B45] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#151311] transition-colors hover:bg-[#F5EBDD]"
                  >
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
