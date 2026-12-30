import { useState } from 'react';
import {
  Mail,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  User,
  Phone,
  Users,
  BedDouble,
  Building2,
  MessageSquare,
  Leaf,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';
import { ROOMS, HOLIDAY_ROOMS } from '../data/rooms';
import { buildContactWhatsAppUrl, buildMailtoUrl } from '../utils/whatsapp';

const INITIAL_STATE = {
  fullName: '',
  phone: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  property: 'Thulasi Residency',
  roomPreference: ROOMS[0].name,
  message: '',
};

export default function ContactForm({ isDark = false }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submittedChannel, setSubmittedChannel] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    const digits = form.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.checkIn && form.checkOut && form.checkOut < form.checkIn) {
      next.checkOut = 'Check-out date must be after check-in date.';
    }
    if (!form.guests || Number(form.guests) < 1) {
      next.guests = 'Please enter at least 1 guest.';
    }
    return next;
  };

  const activeRooms =
    form.property === 'Thulasi Holidays' ? HOLIDAY_ROOMS : ROOMS;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'property') {
      const nextList = value === 'Thulasi Holidays' ? HOLIDAY_ROOMS : ROOMS;
      setForm((prev) => ({
        ...prev,
        property: value,
        roomPreference: nextList[0].name,
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedChannel) setSubmittedChannel(null);
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const url = buildContactWhatsAppUrl(form);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedChannel('whatsapp');
  };

  const handleEmailSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    window.location.href = buildMailtoUrl(form);
    setSubmittedChannel('email');
  };

  const labelClass = `flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] uppercase mb-1.5 transition-colors duration-500 ${
    isDark ? 'text-[#E4EFE4]' : 'text-[#164A32]'
  }`;

  const iconColor = `transition-colors duration-500 ${
    isDark ? 'text-[#F4D58A]' : 'text-[#3F7E3D]'
  }`;

  const inputBase = `w-full rounded-xl border py-2.5 text-[13.5px] transition-all duration-500 focus:outline-none focus:border-[#D99A20] focus:ring-2 focus:ring-[#D99A20]/25 ${
    isDark
      ? 'bg-[#0C2116] text-[#FFFDF7] placeholder:text-[#88A090] focus:bg-[#0E271A] [color-scheme:dark]'
      : 'bg-[#F7F3EA] text-[#2B332E] placeholder:text-[#868F84] focus:bg-[#FFFFFF]'
  }`;

  const defaultInputBorder = isDark ? 'border-[#F4D58A]/20' : 'border-[#DFCFAF]';

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className={`h-full backdrop-blur-md rounded-[28px] border overflow-hidden flex flex-col transition-all duration-700 ${
        isDark
          ? 'bg-[#122D1F]/92 border-[#F4D58A]/22 shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
          : 'bg-[#FFFFFF]/96 border-[#E5D3B3]/80 shadow-[0_20px_54px_rgba(16,68,44,0.08)]'
      }`}
    >
      {/* Top fine gold accent rule */}
      <div
        className={`h-[3px] w-full transition-all duration-700 ${
          isDark
            ? 'bg-gradient-to-r from-[#D99A20]/40 via-[#F4D58A] to-[#D99A20]/40'
            : 'bg-gradient-to-r from-[#0E442A] via-[#D99A20] to-[#0E442A]/20'
        }`}
      />

      {/* Clean Modern Editorial Header */}
      <div
        className={`px-6 sm:px-7 pt-5 pb-4 border-b flex items-center justify-between gap-4 transition-colors duration-700 ${
          isDark ? 'border-[#F4D58A]/18' : 'border-[#EFE4CE]'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-700 ${
              isDark
                ? 'bg-[#F4D58A]/14 border border-[#F4D58A]/28'
                : 'bg-[#E6EFE2]'
            }`}
          >
            <CalendarDays
              className={`w-5 h-5 transition-colors duration-700 ${
                isDark ? 'text-[#F4D58A]' : 'text-[#10442C]'
              }`}
              strokeWidth={1.85}
            />
          </div>
          <div>
            <p
              className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-700 ${
                isDark ? 'text-[#F4D58A]' : 'text-[#B77912]'
              }`}
            >
              Plan Your Stay
            </p>
            <h3
              className={`font-serif text-[1.85rem] font-bold leading-tight transition-colors duration-700 ${
                isDark ? 'text-[#FFFDF7]' : 'text-[#10442C]'
              }`}
            >
              Send an Enquiry
            </h3>
          </div>
        </div>
        <Leaf
          aria-hidden="true"
          className={`hidden sm:block w-8 h-8 rotate-12 shrink-0 transition-colors duration-700 ${
            isDark ? 'text-[#F4D58A]/25' : 'text-[#43834B]/25'
          }`}
          strokeWidth={1.3}
        />
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className={labelClass}>
              <User className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Full Name *</span>
            </label>
            <div className="relative">
              <User className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className={`${inputBase} pl-10 pr-4 ${
                  errors.fullName ? 'border-red-400' : defaultInputBorder
                }`}
              />
            </div>
            {errors.fullName && (
              <p className={`mt-1 text-xs inline-flex items-center gap-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className={labelClass}>
              <Phone className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Phone Number *</span>
            </label>
            <div className="relative">
              <Phone className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className={`${inputBase} pl-10 pr-4 ${
                  errors.phone ? 'border-red-400' : defaultInputBorder
                }`}
              />
            </div>
            {errors.phone && (
              <p className={`mt-1 text-xs inline-flex items-center gap-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="sm:col-span-2">
            <label htmlFor="email" className={labelClass}>
              <Mail className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Email Address</span>
            </label>
            <div className="relative">
              <Mail className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`${inputBase} pl-10 pr-4 ${
                  errors.email ? 'border-red-400' : defaultInputBorder
                }`}
              />
            </div>
            {errors.email && (
              <p className={`mt-1 text-xs inline-flex items-center gap-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Check-in */}
          <div>
            <label htmlFor="checkIn" className={labelClass}>
              <CalendarDays className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Check-in Date</span>
            </label>
            <div className="relative">
              <CalendarDays className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="checkIn"
                name="checkIn"
                type="date"
                value={form.checkIn}
                onChange={handleChange}
                className={`${inputBase} pl-10 pr-3 ${defaultInputBorder}`}
              />
            </div>
          </div>

          {/* Check-out */}
          <div>
            <label htmlFor="checkOut" className={labelClass}>
              <CalendarDays className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Check-out Date</span>
            </label>
            <div className="relative">
              <CalendarDays className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="checkOut"
                name="checkOut"
                type="date"
                value={form.checkOut}
                onChange={handleChange}
                className={`${inputBase} pl-10 pr-3 ${
                  errors.checkOut ? 'border-red-400' : defaultInputBorder
                }`}
              />
            </div>
            {errors.checkOut && (
              <p className={`mt-1 text-xs inline-flex items-center gap-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.checkOut}
              </p>
            )}
          </div>

          {/* Guests */}
          <div>
            <label htmlFor="guests" className={labelClass}>
              <Users className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Number of Guests</span>
            </label>
            <div className="relative">
              <Users className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <input
                id="guests"
                name="guests"
                type="number"
                min="1"
                max="20"
                value={form.guests}
                onChange={handleChange}
                className={`${inputBase} pl-10 pr-4 ${
                  errors.guests ? 'border-red-400' : defaultInputBorder
                }`}
              />
            </div>
            {errors.guests && (
              <p className={`mt-1 text-xs inline-flex items-center gap-1 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.guests}
              </p>
            )}
          </div>

          {/* Property Selection */}
          <div>
            <label htmlFor="property" className={labelClass}>
              <Building2 className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Property</span>
            </label>
            <div className="relative">
              <Building2 className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <select
                id="property"
                name="property"
                value={form.property}
                onChange={handleChange}
                className={`${inputBase} pl-10 pr-4 ${defaultInputBorder}`}
              >
                <option
                  value="Thulasi Residency"
                  className={isDark ? 'bg-[#0C2116] text-[#FFFDF7]' : ''}
                >
                  Thulasi Residency
                </option>
                <option
                  value="Thulasi Holidays"
                  className={isDark ? 'bg-[#0C2116] text-[#FFFDF7]' : ''}
                >
                  Thulasi Holidays
                </option>
              </select>
            </div>
          </div>

          {/* Room Preference (dynamic based on selected property) */}
          <div>
            <label htmlFor="roomPreference" className={labelClass}>
              <BedDouble className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Room Preference</span>
            </label>
            <div className="relative">
              <BedDouble className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${iconColor}`} />
              <select
                id="roomPreference"
                name="roomPreference"
                value={form.roomPreference}
                onChange={handleChange}
                className={`${inputBase} pl-10 pr-4 ${defaultInputBorder}`}
              >
                {activeRooms.map((room) => (
                  <option
                    key={room.id}
                    value={room.name}
                    className={isDark ? 'bg-[#0C2116] text-[#FFFDF7]' : ''}
                  >
                    {room.name}
                    {room.capacityLabel ? ` – ${room.capacityLabel}` : ''} ({room.priceFormatted} / {room.unit})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelClass}>
              <MessageSquare className={`w-3.5 h-3.5 ${iconColor}`} />
              <span>Message</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={2}
              value={form.message}
              onChange={handleChange}
              placeholder="Share any special requests or arrival details..."
              className={`${inputBase} px-4 ${defaultInputBorder} resize-none`}
            />
          </div>
        </div>

        {submittedChannel && (
          <div
            className={`mt-3 rounded-xl border px-4 py-2 text-xs flex items-center gap-2 ${
              isDark
                ? 'bg-[#1B422E] border-[#F4D58A]/35 text-[#F4EFE3]'
                : 'bg-[#E8F1E7] border-[#43834B]/30 text-[#164A32]'
            }`}
          >
            <CheckCircle2
              className={`w-4 h-4 shrink-0 ${
                isDark ? 'text-[#F4D58A]' : 'text-[#43834B]'
              }`}
            />
            <span>
              Your enquiry has been prepared in{' '}
              {submittedChannel === 'whatsapp'
                ? 'WhatsApp'
                : 'your email client'}
              . Please press send there to reach us directly.
            </span>
          </div>
        )}

        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <button
            type="submit"
            className={`flex-[1.35] inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold tracking-wide shadow-sm transition-all duration-300 cursor-pointer ${
              isDark
                ? 'bg-[#D99A20] text-[#FFFDF7] border-[#F4D58A]/60 hover:bg-[#B77912]'
                : 'bg-[#0E442A] text-[#FFFDF7] border-[#0E442A] hover:bg-[#165938] hover:border-[#D99A20]'
            }`}
          >
            <WhatsAppIcon
              className={`w-4 h-4 ${isDark ? 'text-[#FFFDF7]' : 'text-[#F4D58A]'}`}
            />
            <span>Send Enquiry</span>
          </button>
        </div>
      </div>
    </form>
  );
}
