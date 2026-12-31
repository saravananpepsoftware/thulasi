import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, CalendarCheck, Snowflake, Briefcase, Users, Home } from 'lucide-react';
import { buildRoomWhatsAppUrl } from '../utils/whatsapp';

const BADGE_ICONS = {
  'suit-room': BedDouble,
  'deluxe-room': Snowflake,
  'premium-room': Briefcase,
  'premium-deluxe-room': Briefcase,
  'holiday-suit-room': Users,
  'holiday-premium-suit': Users,
  'holiday-whole-cottage': Home,
};

export default function RoomCard({ room, index = 0, propertyName }) {
  const BadgeIcon = BADGE_ICONS[room.id] || BedDouble;
  const badgeText = room.capacityLabel ? `For ${room.capacityLabel}` : '';
  const description = room.shortDescription || room.detailDescription;
  const whatsAppRoomLabel = propertyName
    ? `${propertyName} – ${room.name}${room.capacityLabel ? ` (${room.capacityLabel})` : ''}`
    : room.name;

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.93, y: 18 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.68, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-[#FFFDF8] rounded-[28px] border-[4px] border-[#FFFFFF] overflow-hidden shadow-[0_14px_40px_rgba(22,74,50,0.09)] ring-1 ring-[#E6CA8A]/35 hover:ring-[#D99A20]/65 hover:shadow-[0_20px_48px_rgba(22,74,50,0.13)] transition-all duration-300 flex flex-col"
    >
      {/* Top Room Image with gentle organic wave divider */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8EBD0]/40">
        <img
          src={room.image}
          alt={room.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Capacity pill badge (shown when capacityLabel is defined) */}
        {badgeText && (
          <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7]/96 backdrop-blur-sm border border-[#DFBC71] px-3.5 py-1 text-xs font-semibold text-[#164A32] shadow-sm">
            <BadgeIcon className="w-3.5 h-3.5 text-[#3F7E3D]" strokeWidth={1.9} />
            <span>{badgeText}</span>
          </div>
        )}

        {/* Soft organic cream wave cutting across bottom of photo */}
        <svg
          viewBox="0 0 400 44"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-[1px] inset-x-0 w-full h-8 sm:h-9"
        >
          <path
            d="M0 16 C 85 40, 175 4, 275 18 C 335 27, 375 14, 400 8 L 400 44 L 0 44 Z"
            fill="#F4EBD6"
            opacity="0.72"
          />
          <path
            d="M0 24 C 95 44, 185 10, 290 22 C 345 28, 380 18, 400 14 L 400 44 L 0 44 Z"
            fill="#FFFDF8"
          />
        </svg>
      </div>

      {/* Card Body */}
      <div className="px-5 sm:px-6 pt-3 pb-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-[1.6rem] sm:text-[1.72rem] font-bold text-[#10442C] leading-tight">
              {room.name}
            </h3>
            <div className="w-16 h-[1.5px] bg-gradient-to-r from-[#D99A20] to-[#F4D58A]/40 mt-1.5" />
          </div>

          <div className="text-right shrink-0">
            <span className="font-numerals text-[1.4rem] sm:text-[1.5rem] font-semibold text-[#9A650A] leading-none block">
              {room.priceFormatted}
            </span>
            <span className="text-[11px] font-medium text-[#4C5A51] block mt-1">
              per {room.unit.toLowerCase()}
            </span>
          </div>
        </div>

        <p className="mt-3.5 text-[13.5px] sm:text-[14px] text-[#35433B] leading-relaxed text-justify mb-6 flex-1">
          {description}
        </p>

        {/* Pill Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-auto">
          <Link
            to={`/rooms#${room.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D9B972] bg-[#FFFDF7] text-[#10442C] px-3 py-2.5 text-[13px] font-semibold hover:bg-[#FDF5E2] hover:border-[#D99A20] transition-colors whitespace-nowrap"
          >
            <span>Explore Room</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>

          <a
            href={buildRoomWhatsAppUrl(whatsAppRoomLabel, room.priceFormatted)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#10442C] text-[#FFFDF7] border border-[#10442C] px-3 py-2.5 text-[13px] font-semibold hover:bg-[#19573a] hover:border-[#D99A20] shadow-sm transition-colors whitespace-nowrap"
          >
            <CalendarCheck className="w-3.5 h-3.5 text-[#E8CF8E] shrink-0" />
            <span>Book Now</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
