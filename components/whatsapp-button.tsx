'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { siteContact } from '@/lib/site-contact';

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  disabled?: boolean;
  orderRequestPayload?: {
    productId: string;
    productName: string;
    productCategory: string;
    productGender: 'pria' | 'wanita';
    productPrice: number;
    selectedColor?: string;
    selectedSize?: string;
    whatsappMessage: string;
  };
}

export function WhatsAppButton({
  message,
  className = '',
  disabled = false,
  orderRequestPayload,
}: WhatsAppButtonProps) {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneNumber = siteContact.whatsappNumber;
  const encodedMessage = encodeURIComponent(message ?? t('whatsappDefaultMessage'));
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  const handleClick = async () => {
    if (disabled || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (orderRequestPayload) {
        await fetch('/api/order-requests', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderRequestPayload),
        });
      }
    } catch (error) {
      console.error('Failed to save order request', error);
    } finally {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || isSubmitting}
      className={`inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      <MessageCircle size={20} />
      {isSubmitting ? t('sendingOrder') : t('order')}
    </button>
  );
}

export function FloatingWhatsAppButton() {
  const { t } = useLanguage();
  const phoneNumber = siteContact.whatsappNumber;
  const encodedMessage = encodeURIComponent(t('whatsappDefaultMessage'));
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:opacity-90 transition-opacity"
      aria-label={t('whatsappAriaLabel')}
    >
      <MessageCircle size={28} />
    </a>
  );
}
