'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { contactAPI } from '@/lib/api';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      await contactAPI.send(data);
      setStatus('success');
      reset();
    } catch (err) {
      setStatus('error');
      const apiErrors = err?.response?.data;
      if (apiErrors && typeof apiErrors === 'object') {
        const firstMsg = Object.values(apiErrors).flat()[0];
        setErrorMsg(firstMsg || 'Something went wrong. Please try again.');
      } else {
        setErrorMsg('Unable to reach the server. Please try again shortly.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            id="name"
            type="text"
            className="input-field"
            placeholder="Your full name"
            {...register('name', {
              required: 'Please enter your name',
              minLength: { value: 2, message: 'Name is too short' },
              maxLength: { value: 100, message: 'Name is too long' },
            })}
          />
          {errors.name && <p className="form-error">{errors.name.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            className="input-field"
            placeholder="98XXXXXXXX"
            {...register('phone', {
              required: 'Please enter your phone number',
              pattern: {
                value: /^[+]?[\d\s-]{7,15}$/,
                message: 'Enter a valid phone number',
              },
            })}
          />
          {errors.phone && <p className="form-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="email">Email Address *</label>
        <input
          id="email"
          type="email"
          className="input-field"
          placeholder="you@example.com"
          {...register('email', {
            required: 'Please enter your email',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email address',
            },
          })}
        />
        {errors.email && <p className="form-error">{errors.email.message}</p>}
      </div>

      <div>
        <label className="form-label" htmlFor="subject">Subject *</label>
        <input
          id="subject"
          type="text"
          className="input-field"
          placeholder="How can we help you?"
          {...register('subject', {
            required: 'Please enter a subject',
            maxLength: { value: 150, message: 'Subject is too long' },
          })}
        />
        {errors.subject && <p className="form-error">{errors.subject.message}</p>}
      </div>

      <div>
        <label className="form-label" htmlFor="message">Message *</label>
        <textarea
          id="message"
          rows={5}
          className="input-field resize-none"
          placeholder="Tell us more about your health concern or query..."
          {...register('message', {
            required: 'Please write a message',
            minLength: { value: 10, message: 'Message should be at least 10 characters' },
            maxLength: { value: 2000, message: 'Message is too long' },
          })}
        />
        {errors.message && <p className="form-error">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Send Message
          </>
        )}
      </button>

      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-3 bg-forest-50 border border-forest-200 rounded-xl p-4"
          >
            <CheckCircle2 className="w-5 h-5 text-forest-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-forest-800">
              Thank you! Your message has been sent to our team. We'll get back to you shortly.
            </p>
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4"
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{errorMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
