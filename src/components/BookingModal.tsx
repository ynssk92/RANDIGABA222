import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import {
  X,
  CheckCircle,
  MessageSquare,
  PhoneCall,
  ExternalLink,
  AlertCircle,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import {
  OFFICIAL_WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  getLocalTodayISO,
  isValidISODate,
  openWhatsAppUrl
} from '../utils/whatsapp';

type BookingFieldKey =
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'checkIn'
  | 'checkOut'
  | 'guests';

type BookingErrors = Partial<Record<BookingFieldKey, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const BookingModal: React.FC = () => {
  const {
    isBookingOpen,
    setIsBookingOpen,
    rooms,
    selectedBookingRoomId,
    addBooking,
    settings,
    language
  } = useApp();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [roomId, setRoomId] = useState(selectedBookingRoomId || rooms[0]?.id || 'any');
  const [specialRequest, setSpecialRequest] = useState('');

  const [errors, setErrors] = useState<BookingErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBookingId, setSubmittedBookingId] = useState<string | null>(null);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string>('');
  const [autoOpenFailed, setAutoOpenFailed] = useState(false);

  const submitLockRef = useRef(false);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const checkInRef = useRef<HTMLInputElement>(null);
  const checkOutRef = useRef<HTMLInputElement>(null);
  const guestsRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (isBookingOpen && selectedBookingRoomId) {
      setRoomId(selectedBookingRoomId);
    } else if (isBookingOpen && !roomId && rooms[0]?.id) {
      setRoomId(rooms[0].id);
    }
  }, [isBookingOpen, selectedBookingRoomId, rooms, roomId]);

  if (!isBookingOpen) return null;

  const todayISO = getLocalTodayISO();
  const anyRoomLabel =
    language === 'fr'
      ? 'Tout sanctuaire disponible'
      : language === 'ar'
      ? 'أي غرفة متاحة'
      : 'Any Available Sanctuary';

  const getPreferredRoomLabel = (selectedId: string): string => {
    if (selectedId === 'any') return anyRoomLabel;
    const match = rooms.find((r) => r.id === selectedId);
    return match ? match.name[language] : anyRoomLabel;
  };

  const clearFieldError = (field: BookingFieldKey) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateForm = (): BookingErrors => {
    const nextErrors: BookingErrors = {};
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFirst) {
      nextErrors.firstName =
        language === 'fr'
          ? 'Le prénom est requis.'
          : language === 'ar'
          ? 'الاسم الشخصي مطلوب.'
          : 'First name is required.';
    }

    if (!trimmedLast) {
      nextErrors.lastName =
        language === 'fr'
          ? 'Le nom est requis.'
          : language === 'ar'
          ? 'الاسم العائلي مطلوب.'
          : 'Last name is required.';
    }

    if (!trimmedEmail) {
      nextErrors.email =
        language === 'fr'
          ? 'L’adresse e-mail est requise.'
          : language === 'ar'
          ? 'البريد الإلكتروني مطلوب.'
          : 'Email address is required.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email =
        language === 'fr'
          ? 'Veuillez saisir une adresse e-mail valide.'
          : language === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.';
    }

    const validCheckIn = isValidISODate(checkIn);
    const validCheckOut = isValidISODate(checkOut);

    if (!checkIn) {
      nextErrors.checkIn =
        language === 'fr'
          ? 'La date d’arrivée est requise.'
          : language === 'ar'
          ? 'تاريخ الوصول مطلوب.'
          : 'Check-in date is required.';
    } else if (!validCheckIn) {
      nextErrors.checkIn =
        language === 'fr'
          ? 'Veuillez choisir une date d’arrivée valide.'
          : language === 'ar'
          ? 'يرجى اختيار تاريخ وصول صحيح.'
          : 'Please select a valid check-in date.';
    } else if (checkIn < todayISO) {
      nextErrors.checkIn =
        language === 'fr'
          ? 'La date d’arrivée ne peut pas être dans le passé.'
          : language === 'ar'
          ? 'لا يمكن أن يكون تاريخ الوصول في الماضي.'
          : 'Check-in date cannot be in the past.';
    }

    if (!checkOut) {
      nextErrors.checkOut =
        language === 'fr'
          ? 'La date de départ est requise.'
          : language === 'ar'
          ? 'تاريخ المغادرة مطلوب.'
          : 'Check-out date is required.';
    } else if (!validCheckOut) {
      nextErrors.checkOut =
        language === 'fr'
          ? 'Veuillez choisir une date de départ valide.'
          : language === 'ar'
          ? 'يرجى اختيار تاريخ مغادرة صحيح.'
          : 'Please select a valid check-out date.';
    } else if (validCheckIn && checkOut <= checkIn) {
      nextErrors.checkOut =
        language === 'fr'
          ? 'La date de départ doit être postérieure à la date d’arrivée.'
          : language === 'ar'
          ? 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.'
          : 'Check-out date must be later than check-in date.';
    }

    if (!Number.isInteger(guests) || guests < 1) {
      nextErrors.guests =
        language === 'fr'
          ? 'Veuillez sélectionner un nombre de voyageurs valide.'
          : language === 'ar'
          ? 'يرجى اختيار عدد صحيح من النزلاء.'
          : 'Please select a valid number of guests.';
    }

    return nextErrors;
  };

  const focusFirstInvalidField = (validationErrors: BookingErrors) => {
    const order: Array<[BookingFieldKey, React.RefObject<HTMLElement | null>]> = [
      ['firstName', firstNameRef],
      ['lastName', lastNameRef],
      ['email', emailRef],
      ['checkIn', checkInRef],
      ['checkOut', checkOutRef],
      ['guests', guestsRef]
    ];

    for (const [key, ref] of order) {
      if (validationErrors[key]) {
        ref.current?.focus();
        break;
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (submitLockRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstInvalidField(validationErrors);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setErrors({});

    try {
      const preferredRoomLabel = getPreferredRoomLabel(roomId);

      const newId = addBooking({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        checkIn,
        checkOut,
        guests,
        roomId,
        specialRequest: specialRequest.trim()
      });

      const message = formatBookingWhatsAppMessage({
        firstName,
        lastName,
        email,
        phone,
        country,
        checkIn,
        checkOut,
        guests,
        preferredRoom: preferredRoomLabel,
        specialRequest
      });

      const whatsappUrl = buildWhatsAppUrl(message);
      const opened = openWhatsAppUrl(whatsappUrl);

      setPreparedWhatsAppUrl(whatsappUrl);
      setAutoOpenFailed(!opened);
      setSubmittedBookingId(newId);
    } finally {
      window.setTimeout(() => {
        setIsSubmitting(false);
        submitLockRef.current = false;
      }, 600);
    }
  };

  const handleEditDetails = () => {
    setSubmittedBookingId(null);
    setAutoOpenFailed(false);
  };

  const handleResetAndClose = () => {
    setSubmittedBookingId(null);
    setAutoOpenFailed(false);
    setErrors({});
    setIsBookingOpen(false);
  };

  const directWhatsAppUrl = buildWhatsAppUrl();
  const safePhoneHref = `tel:${settings.phone.replace(/\s+/g, '')}`;

  const inputBaseClass = (hasError: boolean) =>
    `w-full h-11 px-3.5 bg-[#FCFBF7] border text-sm text-[#24241F] placeholder:text-[#24241F]/40 transition-colors focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-[#9A3B26] focus:border-[#9A3B26] focus:ring-[#9A3B26]/30'
        : 'border-[#4B502E]/25 hover:border-[#4B502E]/50 focus:border-[#4B502E] focus:ring-[#4B502E]/25'
    }`;

  const renderFieldError = (field: BookingFieldKey) => {
    if (!errors[field]) return null;
    return (
      <p
        role="alert"
        className="mt-1.5 flex items-center gap-1.5 text-xs font-sans text-[#9A3B26]"
      >
        <AlertCircle size={13} className="shrink-0" />
        <span>{errors[field]}</span>
      </p>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#24241F]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#F7F3EA] text-[#24241F] shadow-2xl p-5 sm:p-9 my-auto border border-[#4B502E]/20 animate-fadeIn">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 text-[#24241F]/80 hover:text-[#4B502E] transition-colors cursor-pointer"
          aria-label="Close booking modal"
        >
          <X size={22} />
        </button>

        {submittedBookingId ? (
          <div className="py-8 sm:py-10 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 bg-[#4B502E]/10 text-[#4B502E] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={30} />
            </div>

            <span className="text-[11px] uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold block mb-2">
              {language === 'fr'
                ? `DEMANDE PRÊTE POUR WHATSAPP · ${submittedBookingId}`
                : language === 'ar'
                ? `طلب جاهز عبر واتساب · ${submittedBookingId}`
                : `WHATSAPP REQUEST READY · ${submittedBookingId}`}
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl text-[#24241F] mb-4">
              {language === 'fr'
                ? 'Votre demande est prête à être envoyée.'
                : language === 'ar'
                ? 'طلب الحجز جاهز للإرسال.'
                : 'Your booking request is ready.'}
            </h3>

            <p className="font-sans text-sm sm:text-base text-[#24241F]/80 leading-relaxed mb-4">
              {language === 'fr'
                ? 'Votre demande de réservation est prête ! WhatsApp s’est ouvert avec les détails de votre séjour. Veuillez vérifier les informations puis appuyer sur ENVOYER pour transmettre votre demande.'
                : language === 'ar'
                ? 'طلب حجزك جاهز! تم فتح واتساب مع تفاصيل إقامتك. يرجى مراجعة المعلومات ثم الضغط على إرسال لإتمام إرسال طلبك.'
                : 'Your booking request is ready! WhatsApp has been opened with your reservation details. Please review the information and press SEND to submit your request.'}
            </p>

            <p className="font-sans text-xs text-[#24241F]/60 mb-6">
              {autoOpenFailed
                ? language === 'fr'
                  ? 'Si WhatsApp ne s’est pas ouvert automatiquement, cliquez sur le bouton ci-dessous pour ouvrir votre message :'
                  : language === 'ar'
                  ? 'إذا لم يُفتح واتساب تلقائياً، يرجى الضغط على الزر أدناه لفتح رسالتك يدوياً:'
                  : 'If WhatsApp did not open automatically, use the button below to open your pre-filled message manually:'
                : language === 'fr'
                ? `Destination officielle : ${OFFICIAL_WHATSAPP_DISPLAY} · Si la fenêtre ne s’est pas ouverte, cliquez ci-dessous.`
                : language === 'ar'
                ? `الرقم الرسمي: ${OFFICIAL_WHATSAPP_DISPLAY} · إذا لم تظهر نافذة واتساب، اضغط أدناه.`
                : `Official destination: ${OFFICIAL_WHATSAPP_DISPLAY} · If the window didn’t open, click below.`}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
              <a
                href={preparedWhatsAppUrl || directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4B502E] text-[#F7F3EA] text-xs font-sans tracking-[0.18em] uppercase hover:bg-[#414628] transition-colors"
              >
                <MessageSquare size={16} />
                <span>
                  {language === 'fr'
                    ? 'Ouvrir WhatsApp'
                    : language === 'ar'
                    ? 'فتح واتساب'
                    : 'Open WhatsApp'}
                </span>
              </a>

              <button
                type="button"
                onClick={handleEditDetails}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#4B502E]/40 text-[#4B502E] text-xs font-sans tracking-[0.18em] uppercase hover:bg-[#4B502E]/10 transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>
                  {language === 'fr'
                    ? 'Modifier'
                    : language === 'ar'
                    ? 'تعديل التفاصيل'
                    : 'Edit Details'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-3 border border-[#4B502E] text-[#4B502E] text-xs font-sans tracking-[0.18em] uppercase hover:bg-[#4B502E]/10 transition-colors cursor-pointer"
              >
                {language === 'fr' ? 'Fermer' : language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>

            <p className="font-sans text-[11px] text-[#24241F]/55">
              {language === 'fr'
                ? 'Votre réservation ne sera confirmée qu’après validation par notre équipe sur WhatsApp.'
                : language === 'ar'
                ? 'لا يُعدّ الحجز مؤكداً إلا بعد موافقة فريقنا عبر واتساب.'
                : 'Your reservation is not confirmed until our hosts review and accept your request on WhatsApp.'}
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-7 pr-8">
              <Logo variant="header" className="mb-4" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-sans text-[#4B502E] font-semibold block mb-2">
                {language === 'fr'
                  ? 'DEMANDE DE RÉSERVATION DIRECTE'
                  : language === 'ar'
                  ? 'طلب حجز مباشر'
                  : 'DIRECT RESERVATION INQUIRY'}
              </span>
              <h2
                id="booking-modal-title"
                className="font-serif text-3xl sm:text-4xl text-[#24241F] font-normal mb-2"
              >
                {language === 'fr'
                  ? 'Vérifier les disponibilités & Réserver'
                  : language === 'ar'
                  ? 'التحقق من التوفر وطلب الحجز'
                  : 'Check Availability & Reserve'}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#24241F]/70 leading-relaxed">
                {language === 'fr'
                  ? 'Chaque demande est envoyée directement à nos hôtes via WhatsApp. Aucun paiement requis à cette étape.'
                  : language === 'ar'
                  ? 'يُرسل كل طلب مباشرة إلى مضيفينا عبر واتساب. لا يُطلب أي دفع مسبق في هذه المرحلة.'
                  : 'Every request is sent directly to our hosts via WhatsApp. No upfront charge is made at this stage.'}
              </p>
            </div>

            {/* Direct Contact Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-8 p-2.5 bg-[#EFE8DA] border border-[#4B502E]/10 text-xs font-sans">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2.5 hover:bg-[#F7F3EA] text-[#4B502E] transition-colors"
              >
                <MessageSquare size={16} className="shrink-0" />
                <span className="font-medium">Direct WhatsApp</span>
              </a>

              <a
                href={safePhoneHref}
                className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2.5 hover:bg-[#F7F3EA] text-[#4B502E] transition-colors"
              >
                <PhoneCall size={16} className="shrink-0" />
                <span className="font-medium">Direct Phone</span>
              </a>

              <a
                href={settings.bookingComUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2.5 hover:bg-[#F7F3EA] text-[#4B502E] transition-colors"
              >
                <ExternalLink size={16} className="shrink-0" />
                <span className="font-medium">Booking.com</span>
              </a>
            </div>

            {/* Booking Request Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#4B502E]/80 font-semibold border-b border-[#4B502E]/15 pb-2 mb-4">
                  {language === 'fr'
                    ? 'Informations personnelles'
                    : language === 'ar'
                    ? 'المعلومات الشخصية'
                    : 'Personal Information'}
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-first-name"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Prénom *' : language === 'ar' ? 'الاسم الشخصي *' : 'First Name *'}
                      </label>
                      <input
                        id="booking-first-name"
                        ref={firstNameRef}
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          clearFieldError('firstName');
                        }}
                        placeholder="e.g. Elena"
                        aria-invalid={Boolean(errors.firstName)}
                        className={inputBaseClass(Boolean(errors.firstName))}
                      />
                      {renderFieldError('firstName')}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-last-name"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Nom *' : language === 'ar' ? 'الاسم العائلي *' : 'Last Name *'}
                      </label>
                      <input
                        id="booking-last-name"
                        ref={lastNameRef}
                        type="text"
                        required
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          clearFieldError('lastName');
                        }}
                        placeholder="e.g. Moretti"
                        aria-invalid={Boolean(errors.lastName)}
                        className={inputBaseClass(Boolean(errors.lastName))}
                      />
                      {renderFieldError('lastName')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 lg:col-span-1">
                      <label
                        htmlFor="booking-email"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="booking-email"
                        ref={emailRef}
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        placeholder="name@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {renderFieldError('email')}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+212 ..."
                        className={inputBaseClass(false)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-country"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Pays de résidence' : language === 'ar' ? 'البلد' : 'Country'}
                      </label>
                      <input
                        id="booking-country"
                        type="text"
                        autoComplete="country-name"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g. France, UK"
                        className={inputBaseClass(false)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#4B502E]/80 font-semibold border-b border-[#4B502E]/15 pb-2 mb-4">
                  {language === 'fr'
                    ? 'Détails de la réservation'
                    : language === 'ar'
                    ? 'تفاصيل الحجز'
                    : 'Reservation Details'}
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="booking-check-in"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Arrivée (Check-in) *' : language === 'ar' ? 'تاريخ الوصول *' : 'Check-in *'}
                      </label>
                      <input
                        id="booking-check-in"
                        ref={checkInRef}
                        type="date"
                        required
                        min={todayISO}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          clearFieldError('checkIn');
                          if (checkOut && e.target.value && checkOut <= e.target.value) {
                            clearFieldError('checkOut');
                          }
                        }}
                        aria-invalid={Boolean(errors.checkIn)}
                        className={inputBaseClass(Boolean(errors.checkIn))}
                      />
                      {renderFieldError('checkIn')}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-check-out"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Départ (Check-out) *' : language === 'ar' ? 'تاريخ المغادرة *' : 'Check-out *'}
                      </label>
                      <input
                        id="booking-check-out"
                        ref={checkOutRef}
                        type="date"
                        required
                        min={checkIn && checkIn >= todayISO ? checkIn : todayISO}
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          clearFieldError('checkOut');
                        }}
                        aria-invalid={Boolean(errors.checkOut)}
                        className={inputBaseClass(Boolean(errors.checkOut))}
                      />
                      {renderFieldError('checkOut')}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                      >
                        {language === 'fr' ? 'Voyageurs *' : language === 'ar' ? 'عدد النزلاء *' : 'Guests *'}
                      </label>
                      <select
                        id="booking-guests"
                        ref={guestsRef}
                        value={guests}
                        onChange={(e) => {
                          setGuests(Number(e.target.value));
                          clearFieldError('guests');
                        }}
                        aria-invalid={Boolean(errors.guests)}
                        className={inputBaseClass(Boolean(errors.guests))}
                      >
                        <option value={1}>
                          {language === 'fr' ? '1 Voyageur' : language === 'ar' ? 'نزيل واحد' : '1 Guest'}
                        </option>
                        <option value={2}>
                          {language === 'fr' ? '2 Voyageurs' : language === 'ar' ? 'نزيلان' : '2 Guests'}
                        </option>
                        <option value={3}>
                          {language === 'fr' ? '3 Voyageurs' : language === 'ar' ? '3 نزلاء' : '3 Guests'}
                        </option>
                        <option value={4}>
                          {language === 'fr' ? '4 Voyageurs' : language === 'ar' ? '4 نزلاء' : '4 Guests'}
                        </option>
                        <option value={5}>
                          {language === 'fr' ? '5 Voyageurs' : language === 'ar' ? '5 نزلاء' : '5 Guests'}
                        </option>
                        <option value={6}>
                          {language === 'fr'
                            ? 'Maison entière (jusqu’à 6)'
                            : language === 'ar'
                            ? 'البيت بالكامل (حتى 6)'
                            : 'Whole House (Up to 6)'}
                        </option>
                      </select>
                      {renderFieldError('guests')}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-room"
                      className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                    >
                      {language === 'fr' ? 'Chambre souhaitée' : language === 'ar' ? 'الغرفة المختارة' : 'Preferred Room'}
                    </label>
                    <select
                      id="booking-room"
                      value={roomId}
                      onChange={(e) => setRoomId(e.target.value)}
                      className={inputBaseClass(false)}
                    >
                      {rooms.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name[language]}
                        </option>
                      ))}
                      <option value="any">{anyRoomLabel}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#4B502E]/80 font-semibold border-b border-[#4B502E]/15 pb-2 mb-4">
                  {language === 'fr'
                    ? 'Demandes particulières'
                    : language === 'ar'
                    ? 'الطلبات الخاصة'
                    : 'Special Requests'}
                </h3>

                <div>
                  <label
                    htmlFor="booking-special-requests"
                    className="block text-[11px] font-sans tracking-wider uppercase text-[#4B502E] font-medium mb-1.5"
                  >
                    {language === 'fr'
                      ? 'Demande particulière ou notes diététiques'
                      : language === 'ar'
                      ? 'ملاحظات خاصة أو تفضيلات غذائية'
                      : 'Special Requests or Dietary Notes'}
                  </label>
                  <textarea
                    id="booking-special-requests"
                    rows={3}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder={
                      language === 'fr'
                        ? 'Arrivée tardive, petit-déjeuner végétarien, préférence de chambre calme...'
                        : language === 'ar'
                        ? 'وصول متأخر، إفطار نباتي، تفضيل غرفة هادئة...'
                        : 'Late arrival, vegetarian breakfast, quiet room preference...'
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FCFBF7] border border-[#4B502E]/25 hover:border-[#4B502E]/50 text-sm text-[#24241F] placeholder:text-[#24241F]/40 focus:border-[#4B502E] focus:ring-1 focus:ring-[#4B502E]/25 focus:outline-none resize-y transition-colors"
                  />
                </div>
              </div>

              {/* Submit Area */}
              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#4B502E]/15">
                <p className="text-xs font-sans text-[#24241F]/60">
                  {language === 'fr'
                    ? `Envoi direct vers WhatsApp (${OFFICIAL_WHATSAPP_DISPLAY}).`
                    : language === 'ar'
                    ? `إرسال مباشر إلى واتساب (${OFFICIAL_WHATSAPP_DISPLAY}).`
                    : `Opens WhatsApp addressed to ${OFFICIAL_WHATSAPP_DISPLAY}.`}
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#4B502E] text-[#F7F3EA] text-xs font-sans tracking-[0.2em] uppercase hover:bg-[#414628] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>
                        {language === 'fr'
                          ? 'Préparation...'
                          : language === 'ar'
                          ? 'جارٍ التحضير...'
                          : 'Preparing...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <MessageSquare size={15} />
                      <span>
                        {language === 'fr'
                          ? 'Envoyer la demande'
                          : language === 'ar'
                          ? 'إرسال طلب الحجز'
                          : 'Submit Booking Request'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
