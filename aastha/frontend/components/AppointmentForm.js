'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { appointmentAPI } from '@/lib/api';
import { appointmentServiceOptions } from '@/lib/servicesData';

function todayISO() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export default function AppointmentForm() {
  const [status, setStatus] = useState('idle');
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
      await appointmentAPI.book(data);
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
          <label className="form-label" htmlFor="full_name">Full Name *</label>
          <input
            id="full_name"
            type="text"
            className="input-field"
            placeholder="Your full name"
            {...register('full_name', {
              required: 'Please enter your name',
              minLength: { value: 2, message: 'Name is too short' },
            })}
          />
          {errors.full_name && <p className="form-error">{errors.full_name.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            min="1"
            max="120"
            className="input-field"
            placeholder="e.g. 34"
            {...register('age', {
              min: { value: 1, message: 'Enter a valid age' },
              max: { value: 120, message: 'Enter a valid age' },
            })}
          />
          {errors.age && <p className="form-error">{errors.age.message}</p>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="form-label" htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            className="input-field"
            placeholder="98XXXXXXXX"
            {...register('phone', {
              required: 'Please enter your phone number',
              pattern: { value: /^[+]?[\d\s-]{7,15}$/, message: 'Enter a valid phone number' },
            })}
          />
          {errors.phone && <p className="form-error">{errors.phone.message}</p>}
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
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="form-error">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="service">Service Required *</label>
        <select
          id="service"
          className="input-field"
          defaultValue=""
          {...register('service', { required: 'Please select a service' })}
        >
          <option value="" disabled>Select a therapy or service</option>
          {appointmentServiceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.service && <p className="form-error">{errors.service.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="form-label" htmlFor="preferred_date">Preferred Date *</label>
          <input
            id="preferred_date"
            type="date"
            min={todayISO()}
            className="input-field"
            {...register('preferred_date', { required: 'Please choose a preferred date' })}
          />
          {errors.preferred_date && <p className="form-error">{errors.preferred_date.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="preferred_time">Preferred Time *</label>
          <select
            id="preferred_time"
            className="input-field"
            defaultValue=""
            {...register('preferred_time', { required: 'Please choose a preferred time' })}
          >
            <option value="" disabled>Select a time slot</option>
            <option value="Morning (7 AM – 10 AM)">Morning (7 AM – 10 AM)</option>
            <option value="Midday (10 AM – 1 PM)">Midday (10 AM – 1 PM)</option>
            <option value="Afternoon (1 PM – 4 PM)">Afternoon (1 PM – 4 PM)</option>
            <option value="Evening (4 PM – 6 PM)">Evening (4 PM – 6 PM)</option>
          </select>
          {errors.preferred_time && <p className="form-error">{errors.preferred_time.message}</p>}
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="notes">Additional Notes</label>
        <textarea
          id="notes"
          rows={4}
          className="input-field resize-none"
          placeholder="Tell us about your condition or any special requirements..."
          {...register('notes', { maxLength: { value: 1500, message: 'Notes are too long' } })}
        />
        {errors.notes && <p className="form-error">{errors.notes.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Booking...
          </>
        ) : (
          <>
            <CalendarCheck className="w-4 h-4" /> Confirm Appointment Request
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
              Your appointment request has been received! Our team will call or
              email you shortly to confirm the schedule.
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
