import { Map, Phone, Mail } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

export const CONTACT_INFO = [
  {
    id: 'address',
    titleKey: 'contact.info.items.address.title',
    descriptionKey: 'contact.info.items.address.description',
    icon: Map,
    type: 'address',
  },
  {
    id: 'phone',
    titleKey: 'contact.info.items.phone.title',
    description: '+966 11 123 4567',
    icon: Phone,
    type: 'phone',
  },
  {
    id: 'email',
    titleKey: 'contact.info.items.email.title',
    description: 'info@futurevision.edu.sy',
    icon: Mail,
    type: 'email',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'facebook',
    href: 'https://facebook.com',
    labelKey: 'contact.info.social.facebook',
    icon: FaFacebookF,
  },
  {
    id: 'instagram',
    href: 'https://instagram.com',
    labelKey: 'contact.info.social.instagram',
    icon: FaInstagram,
  },
  {
    id: 'whatsapp',
    href: 'https://wa.me/966111234567',
    labelKey: 'contact.info.social.whatsapp',
    icon: FaWhatsapp,
  },
];
