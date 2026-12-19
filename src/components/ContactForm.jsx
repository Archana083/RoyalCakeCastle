import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuSend, LuLoaderCircle, LuCircleCheck } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Button from './Button';
import { siteConfig } from '../config/siteConfig';
import { openWhatsApp } from '../utils/whatsapp';
import { ease } from '../utils/motion';

const initial = { name: '', phone: '', email: '', message: '', company: '' };

const normalisePhone = (value) => {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
};

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!/^[6-9]\d{9}$/.test(normalisePhone(values.phone)))
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  return errors;
}

const composeMessage = (v) =>
  [
    'Hello Royal Cake Castle! I have an enquiry from your website.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
    '',
    v.message.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-burgundy">
        {label}
        {optional && <span className="text-xs font-normal text-charcoal/45">Optional</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 text-[13px] text-rose-700"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [sentVia, setSentVia] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const update = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };

  const blur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, message: true });
    if (Object.keys(found).length) {
      e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    if (values.company) return; // honeypot: silently ignore bots

    const { endpoint } = siteConfig.contactForm;
    setSubmittedName(values.name.trim().split(' ')[0]);

    if (!endpoint) {
      openWhatsApp(composeMessage(values));
      setSentVia('whatsapp');
      setStatus('success');
      setValues(initial);
      setTouched({});
      return;
    }

    try {
      setStatus('sending');
      const { company, ...payload } = values;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setSentVia('form');
      setStatus('success');
      setValues(initial);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: update,
    onBlur: blur,
    'aria-invalid': Boolean(errors[name] && touched[name]),
    'aria-describedby': errors[name] && touched[name] ? `contact-${name}-error` : undefined,
    className: `field ${errors[name] && touched[name] ? '!border-rose-400 focus:!ring-rose-200' : ''}`,
  });

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-gold/20 sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.15 }}
              className="grid h-20 w-20 place-items-center rounded-full bg-burgundy text-gold shadow-luxe"
            >
              <LuCircleCheck className="h-9 w-9" aria-hidden="true" />
            </motion.span>
            <h3 className="mt-7 text-3xl font-medium text-burgundy">
              Thank you{submittedName ? `, ${submittedName}` : ''}!
            </h3>
            <p className="mt-3 max-w-sm leading-relaxed text-charcoal/70">
              {sentVia === 'whatsapp'
                ? 'We have opened WhatsApp with your message ready to go — just tap send and our team will get back to you shortly.'
                : 'Your message has been received. Our team will get back to you shortly to plan something sweet.'}
            </p>
            <Button variant="outline" className="mt-8" onClick={() => setStatus('idle')}>
              Send another message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div>
              <h3 className="text-3xl font-medium text-burgundy">Send Us a Message</h3>
              <p className="mt-2 text-sm text-charcoal/60">
                Share your occasion, date and cake idea — we will get back to you soon.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Name" error={touched.name && errors.name}>
                <input type="text" autoComplete="name" placeholder="Your full name" {...fieldProps('name')} />
              </Field>
              <Field id="contact-phone" label="Phone" error={touched.phone && errors.phone}>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  {...fieldProps('phone')}
                />
              </Field>
            </div>
            <Field id="contact-email" label="Email" optional error={touched.email && errors.email}>
              <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
            </Field>
            <Field id="contact-message" label="Message" error={touched.message && errors.message}>
              <textarea
                rows={5}
                placeholder="Tell us about your celebration, date, flavour and design ideas…"
                {...fieldProps('message')}
                className={`${fieldProps('message').className} resize-none`}
              />
            </Field>

            {/* honeypot — hidden from people, catches simple bots */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={update}
              />
            </div>

            {status === 'error' && (
              <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                Sorry, something went wrong while sending. Please try again or reach us directly on WhatsApp.
              </p>
            )}

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" size="lg" disabled={status === 'sending'} className="w-full sm:w-auto">
                {status === 'sending' ? (
                  <>
                    <LuLoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    {siteConfig.contactForm.endpoint ? (
                      <LuSend className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    )}
                    Send Message
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-charcoal/50 sm:text-right">
                {siteConfig.contactForm.endpoint
                  ? 'All fields except email are required.'
                  : 'Opens WhatsApp with your message ready to send.'}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
