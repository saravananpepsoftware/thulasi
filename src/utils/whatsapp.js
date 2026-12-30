import { SITE } from '../data/site';

export function buildWhatsAppUrl(message) {
  const defaultMessage =
    'Hello Thulasi Residency, I would like to enquire about room availability and booking details.';
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export function buildRoomWhatsAppUrl(roomName, priceFormatted) {
  const msg = `Hello Thulasi Residency, I would like to enquire about booking the ${roomName} (${priceFormatted} / Night). Please share availability.`;
  return buildWhatsAppUrl(msg);
}

export function buildContactWhatsAppUrl(form) {
  const lines = [
    'Hello Thulasi Residency, I have a stay enquiry:',
    `Name: ${form.fullName}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : null,
    form.checkIn ? `Check-in: ${form.checkIn}` : null,
    form.checkOut ? `Check-out: ${form.checkOut}` : null,
    form.guests ? `Guests: ${form.guests}` : null,
    form.property ? `Property: ${form.property}` : null,
    form.roomPreference ? `Room Preference: ${form.roomPreference}` : null,
    form.message ? `Message: ${form.message}` : null,
  ].filter(Boolean);
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildMailtoUrl(form) {
  const subject = encodeURIComponent(
    `Stay Enquiry – ${form.roomPreference || 'Thulasi Residency'} (${form.fullName})`
  );
  const body = encodeURIComponent(
    [
      'Hello Thulasi Residency,',
      '',
      'I would like to enquire about a stay:',
      `Full Name: ${form.fullName}`,
      `Phone Number: ${form.phone}`,
      `Email Address: ${form.email || 'Not provided'}`,
      `Check-in Date: ${form.checkIn || 'Not specified'}`,
      `Check-out Date: ${form.checkOut || 'Not specified'}`,
      `Number of Guests: ${form.guests || 'Not specified'}`,
      `Room Preference: ${form.roomPreference || 'Any'}`,
      '',
      'Message:',
      form.message || 'Please share room availability and booking details.',
    ].join('\n')
  );
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}

