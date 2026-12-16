import { doctorData } from '@/data/doctorData';

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for the doctor's WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanDoctorPhone = doctorData.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanDoctorPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats an appointment booking payload into a structured WhatsApp message.
 */
export function formatAppointmentWhatsAppMessage(details: {
  name: string;
  phone: string;
  email: string;
  consultationType: string;
  date: string;
  timeSlot: string;
  reason?: string;
}): string {
  return (
    `*New Appointment Booking Request*\n\n` +
    `*Doctor:* ${doctorData.name}\n` +
    `*Patient Name:* ${details.name}\n` +
    `*Phone:* ${details.phone}\n` +
    `*Email:* ${details.email}\n` +
    `*Consultation Type:* ${details.consultationType}\n` +
    `*Preferred Date:* ${details.date}\n` +
    `*Preferred Time:* ${details.timeSlot}\n` +
    `*Reason:* ${details.reason || 'Consultation'}\n\n` +
    `_Sent from Website Booking Portal_`
  );
}

/**
 * Formats a contact inquiry payload into a structured WhatsApp message.
 */
export function formatContactWhatsAppMessage(details: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): string {
  return (
    `*New Contact Inquiry*\n\n` +
    `*Doctor:* ${doctorData.name}\n` +
    `*Name:* ${details.name}\n` +
    `*Phone:* ${details.phone}\n` +
    `*Email:* ${details.email}\n` +
    `*Message:* ${details.message}\n\n` +
    `_Sent from Website Contact Form_`
  );
}
