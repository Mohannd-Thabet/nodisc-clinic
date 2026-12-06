import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  Bot,
  X,
  Send,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { doctorInfo } from '../../data/doctorInfo';
import { departmentsData } from '../../data/departmentsData';
import { servicesData } from '../../data/servicesData';
import { campaignsData } from '../../data/campaignsData';
import { libraryData } from '../../data/libraryData';

// Normalize Arabic characters for reliable keyword matching
function normalizeArabic(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // remove tashkeel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[؟?!.,،؛:]/g, ' ')
    .trim();
}

export default function SmartAssistant() {
  const { t, lang, isRtl } = useLanguage();
  const isAr = lang === 'ar';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: t('ai.welcome'),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [t('ai.quick1'), t('ai.quick2'), t('ai.quick3'), t('ai.quick4')]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Comprehensive Site Knowledge Base
  const generateReply = (query) => {
    const q = normalizeArabic(query);

    const hasAny = (keywords) => keywords.some((kw) => q.includes(normalizeArabic(kw)));

    // 1. Working hours
    if (hasAny(['دوام', 'ساعات', 'وقت', 'متى', 'يفتح', 'يسكر', 'مواعيد العمل', 'hours', 'time', 'open', 'schedule'])) {
      return {
        text: isAr
          ? 'أوقات الدوام الرسمية في عيادة د. محمد الجرباني (مركز ابن سيناء بصنعاء):\n\n• من السبت إلى الخميس\n• الفترة الصباحية: 9:00 صباحاً – 2:00 ظهراً\n• الفترة المسائية: 4:00 عصراً – 9:00 مساءً\n\n⚠️ يرجى التأكيد المسبق للزيارة هاتفياً عبر الرقم 784545908.'
          : 'Official working hours at Dr. Al-Jarbani Clinic (Ibn Sina Center, Sana\'a):\n\n• Saturday – Thursday\n• Morning Shift: 9:00 AM – 2:00 PM\n• Evening Shift: 4:00 PM – 9:00 PM\n\n⚠️ Please confirm your visit by phone via 784545908.',
        actions: [
          { label: isAr ? 'حجز موعد الآن' : 'Book Appointment', link: '/booking' },
          { label: isAr ? 'مواقع العيادة' : 'Clinic Locations', link: '/contact' },
        ],
      };
    }

    // 2. Location / Address / Branches
    if (hasAny(['مكان', 'عنوان', 'موقع', 'وين', 'اين', 'فين', 'فروع', 'صنعاء', 'الحديده', 'ابن سيناء', 'تعز', 'location', 'address', 'where', 'map', 'branch'])) {
      return {
        text: isAr
          ? 'مواقع عيادة د. محمد عبدالله الجرباني:\n\n📍 العيادة الرئيسية بصنعاء:\nشارع تعز – جولة 45 – فوق صيدلية الفيصل (مركز ابن سيناء الطبي التشخيصي).\n\n📍 فرع الحديدة:\nتتوفر الاستشارات الطبية في محافظة الحديدة بالتنسيق المسبق عبر الهاتف 784545908.\n\n📍 مركز نوديسك للتأهيل وعلاج الألم:\nصنعاء — مركز ابن سيناء الطبي.'
          : 'Dr. Mohammed Al-Jarbani Clinic Locations:\n\n📍 Main Clinic (Sana\'a):\nTaiz St. – 45 Roundabout – Above Al-Faisal Pharmacy (Ibn Sina Medical Diagnostic Center).\n\n📍 Hodeidah Branch:\nConsultations available by prior coordination via 784545908.',
        actions: [
          { label: 'Google Maps', external: 'https://maps.app.goo.gl/hSCBc8ByMq4txKhR9' },
          { label: isAr ? 'تفاصيل المواقع والتواصل' : 'Locations & Contact', link: '/contact' },
        ],
      };
    }

    // 3. Booking / Phone / WhatsApp / Fees
    if (hasAny(['حجز', 'موعد', 'رقم', 'تواصل', 'هاتف', 'جوال', 'اتصال', 'واتساب', 'واتس', 'كشف', 'رسوم', 'سعر الكشف', 'book', 'appointment', 'phone', 'contact', 'whatsapp', 'call'])) {
      return {
        text: isAr
          ? `يمكنك حجز موعد بسهولة عبر:\n\n1. الاتصال المباشر بهاتف العيادة: ${doctorInfo.bookingPhone}\n2. مراسلتنا عبر واتساب: 772070207\n3. تعبئة نموذج الحجز الإلكتروني الذكي في الموقع لتأكيد الموعد فوراً.`
          : `You can easily book an appointment via:\n\n1. Direct Call: +967 ${doctorInfo.bookingPhone}\n2. WhatsApp: +967 772070207\n3. Online Smart Booking Form on our website.`,
        actions: [
          { label: isAr ? 'نموذج الحجز الإلكتروني' : 'Online Booking Form', link: '/booking' },
          { label: isAr ? 'واتساب العيادة' : 'WhatsApp Clinic', external: 'https://wa.me/967772070207' },
        ],
      };
    }

    // 4. Doctor / Bio / Qualifications
    if (hasAny(['دكتور', 'طبيب', 'الجرباني', 'محمد', 'من هو', 'شهادات', 'خبره', 'مؤهلات', 'سيره', 'استشاري', 'doctor', 'aljarbani', 'about', 'who', 'bio', 'cv'])) {
      return {
        text: isAr
          ? `${doctorInfo.aboutDoctor.intro}\n\n• التخصص: ${doctorInfo.title}\n• الخبرة: جراحات المخ وقاع الجمجمة، استئصال الأورام، والجراحات الميكروسكوبية الدقيقة للعمود الفقري.`
          : 'Dr. Mohammed Abdullah Al-Jarbani is a Senior Consultant in Neurosurgery & Spine Surgery in Yemen, specializing in microscopic spine surgery, skull base tumors, and non-surgical pain rehabilitation.',
        actions: [
          { label: isAr ? 'السيرة الذاتية للطبيب' : 'Doctor Biography', link: '/about' },
          { label: isAr ? 'حجز استشارة' : 'Book Consultation', link: '/booking' },
        ],
      };
    }

    // 5. Store / Pharmacy / Braces / Products / Prescription
    if (hasAny(['متجر', 'صيدليه', 'دواء', 'ادويه', 'مشد', 'حزام', 'رقبيه', 'وساده', 'وصفه', 'روشته', 'فيتامين', 'توصيل', 'دفع', 'سله', 'store', 'shop', 'pharmacy', 'product', 'brace', 'prescription'])) {
      return {
        text: isAr
          ? 'يوفر متجر نوديسك الصيدلاني:\n• مشدات ودعامات العمود الفقري والرقبة الطبية\n• أجهزة التحفيز الكهربائي TENS والتأهيل المنزلي\n• المكملات العصبية ومنتجات التجميل والأم والطفل\n• خدمة رفع صورة الوصفة الطبية للتجهيز الفوري والتوصيل.'
          : 'NODISC Pharmacy Store offers:\n• Orthopedic lumbar & cervical braces\n• Home TENS/EMS pain-relief devices\n• Nerve supplements, skincare & mother-baby care\n• Direct prescription image upload & delivery.',
        actions: [
          { label: isAr ? 'دخول متجر نوديسك' : 'Open NODISC Store', link: '/store' },
        ],
      };
    }

    // 6. Free Campaigns
    if (hasAny(['حمله', 'حملات', 'مجاني', 'مجانيه', 'مبادره', 'كشف مجاني', 'campaign', 'free'])) {
      const openCamp = campaignsData.find((c) => c.status === 'open') || campaignsData[0];
      const seatsLeft = openCamp ? Math.max(0, openCamp.totalCapacity - openCamp.bookedCount) : 0;
      return {
        text: isAr
          ? `نقيم حملات طبية مجانية دورية لخدمة المرضى.\n\nالحملة النشطة حالياً:\n• ${openCamp.title}\n• الموعد: ${openCamp.dayLabel}\n• المقاعد المتبقية: ${seatsLeft} مقعد.`
          : `We organize periodic free medical campaigns.\n\nCurrently active:\n• ${openCamp.title}\n• Remaining seats: ${seatsLeft}.`,
        actions: [
          { label: isAr ? 'عرض الحملات والتسجيل' : 'View Campaigns', link: '/campaigns' },
        ],
      };
    }

    // 7. Departments
    if (hasAny(['اقسام', 'قسم', 'عيادات', 'تخصصات', 'مخ', 'اعصاب', 'عمود فقري', 'جمجمه', 'ورم', 'department', 'specialty', 'brain', 'neuro'])) {
      const deptNames = departmentsData.map((d) => `• ${isAr ? d.nameAr : d.nameEn}`).join('\n');
      return {
        text: isAr
          ? `تضم منظومة نوديسك الأقسام التخصصية التالية:\n${deptNames}`
          : `NODISC Medical System includes:\n${deptNames}`,
        actions: [
          { label: isAr ? 'استعراض الأقسام الطبية' : 'Explore Departments', link: '/departments' },
          { label: isAr ? 'التخصصات الـ 13' : 'All 13 Specialties', link: '/specializations' },
        ],
      };
    }

    // 8. Disc / Spine / Pain / NODISC Rehab / Physiotherapy / Sciatica
    if (hasAny(['انزلاق', 'ديسك', 'غضروف', 'عرق النسا', 'ظهر', 'رقبه', 'عمليه', 'جراحه', 'ميكروسكوب', 'تثبيت', 'نوديسك', 'طبيعي', 'تاهيل', 'الم', 'تنميل', 'شد', 'disc', 'surgery', 'spine', 'nodisc', 'physio', 'pain', 'sciatica'])) {
      return {
        text: isAr
          ? 'يؤكد د. محمد الجرباني أن أكثر من 85% من حالات الانزلاق الغضروفي وعرق النسا وآلام الظهر والرقبة تُعالج بنجاح بدون جراحة عبر مركز نوديسك للتأهيل وعلاج الألم (الشد الرقمي للفقرات والعلاج الطبيعي).\n\nويُلجأ للجراحة الميكروسكوبية الدقيقة فقط عند وجود ضعف عصبي أو علامات تستدعي تحرير العصب.'
          : 'Dr. Al-Jarbani confirms over 85% of disc herniation and sciatica cases recover without surgery via NODISC Pain & Rehab Center (computerized decompression & physical therapy), reserving microscopic surgery strictly for nerve compression emergencies.',
        actions: [
          { label: isAr ? 'مركز نوديسك لعلاج الألم' : 'NODISC Pain & Rehab', link: '/departments/pain' },
          { label: isAr ? 'الخدمات والإجراءات' : 'Services & Procedures', link: '/services-list' },
        ],
      };
    }

    // 9. Services
    if (hasAny(['خدمه', 'خدمات', 'اجراء', 'اجراءات', 'عمليات', 'فحص', 'رنين', 'service', 'procedure'])) {
      const srvList = servicesData.slice(0, 4).map((s) => `• ${s.title}`).join('\n');
      return {
        text: isAr
          ? `أبرز الخدمات الطبية والجراحية في العيادة:\n${srvList}\n\nوغيرها من خدمات التأهيل وعلاج الألم.`
          : `Key clinic medical & surgical services:\n${srvList}`,
        actions: [
          { label: isAr ? 'كافة الخدمات الطبية' : 'All Medical Services', link: '/services-list' },
          { label: isAr ? 'حجز خدمة' : 'Book a Service', link: '/booking' },
        ],
      };
    }

    // 10. Library / Articles / Videos / Stories / News
    if (hasAny(['مكتبه', 'مقال', 'مقالات', 'فيديو', 'توعيه', 'قصص', 'نجاح', 'اخبار', 'اعلام', 'library', 'article', 'video', 'news', 'story', 'stories'])) {
      return {
        text: isAr
          ? `تحتوي المكتبة الطبية على ${libraryData.length} مادة تثقيفية من مقالات وحالات مرضية وفيديوهات توعوية بإشراف د. محمد الجرباني، كما يمكنك الاطلاع على قصص التعافي وأخبار المركز.`
          : `Our Medical Library features ${libraryData.length} educational articles, conditions, and videos reviewed by Dr. Al-Jarbani, alongside recovery stories and news.`,
        actions: [
          { label: isAr ? 'المكتبة الطبية' : 'Medical Library', link: '/library' },
          { label: isAr ? 'المركز الإعلامي وقصص النجاح' : 'Media & Stories', link: '/media-center' },
        ],
      };
    }

    // 11. Complaints / Feedback / Survey
    if (hasAny(['شكوى', 'شكاوي', 'مقترح', 'اقتراح', 'استبيان', 'تقييم', 'feedback', 'complaint', 'survey'])) {
      return {
        text: isAr
          ? 'نسعد دائماً بملاحظاتكم واقتراحاتكم لتطوير جودة الرعاية في المركز. يمكنك إرسال رسالتك عبر صندوق الشكاوى والمقترحات أو تعبئة استبيان تقييم الخدمة.'
          : 'We welcome your feedback and suggestions to continuously improve our care.',
        actions: [
          { label: isAr ? 'صندوق الشكاوى والمقترحات' : 'Feedback Box', link: '/feedback' },
          { label: isAr ? 'استبيان تقييم الخدمة' : 'Service Survey', link: '/survey' },
        ],
      };
    }

    // 12. Greetings
    if (hasAny(['سلام', 'مرحبا', 'اهلا', 'هلا', 'صباح', 'مساء', 'hello', 'hi', 'hey'])) {
      return {
        text: isAr
          ? 'أهلاً وسهلاً بك في المساعد الطبي الذكي لعيادة د. محمد الجرباني ومركز نوديسك! كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن موقع العيادة، الدوام، الحجز، الأقسام الطبية، الحملات المجانية، أو متجر نوديسك.'
          : 'Welcome to Dr. Al-Jarbani Clinic & NODISC Smart Assistant! How can I help you today? Ask me about clinic locations, working hours, booking, departments, campaigns, or NODISC Store.',
        actions: [
          { label: isAr ? 'حجز موعد' : 'Book Appointment', link: '/booking' },
          { label: isAr ? 'متجر نوديسك' : 'NODISC Store', link: '/store' },
        ],
      };
    }

    // Default helpful fallback
    return {
      text: isAr
        ? 'أستطيع إجابتك فوراً عن أي استفسار يخص الموقع والعيادة، مثل:\n• أين تقع العيادة وأوقات الدوام\n• السيرة الذاتية للدكتور محمد الجرباني\n• الأقسام الطبية وعلاج الديسك بدون جراحة\n• الحملات المجانية ومتجر نوديسك\n• حجز موعد أو التواصل عبر الواتساب'
        : 'I can help you with anything on our website:\n• Clinic locations & working hours\n• Dr. Al-Jarbani bio & qualifications\n• Medical departments & non-surgical spine care\n• Free campaigns & NODISC Store\n• Booking an appointment.',
      actions: [
        { label: isAr ? 'حجز موعد' : 'Book Appointment', link: '/booking' },
        { label: isAr ? 'الأقسام الطبية' : 'Departments', link: '/departments' },
        { label: isAr ? 'مواقع التواصل' : 'Contact Us', link: '/contact' },
      ],
    };
  };

  const handleSend = (textToSend = null) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateReply(query);
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: reply.text,
        actions: reply.actions || [],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-20 md:bottom-8 ${isRtl ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-50 p-3.5 rounded-full shadow-2xl bg-gradient-to-r from-primary-700 via-secondary-500 to-gold-400 text-white hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center gap-2 border-2 border-white/40 dark:border-slate-800/60`}
        aria-label={t('common.aiAssistant')}
      >
        <div className="relative">
          <Bot className="w-6 h-6 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-white animate-ping" />
        </div>
        <span className="hidden lg:inline text-xs font-bold tracking-wide pe-1">
          {t('common.aiAssistant')}
        </span>
      </button>

      {/* Chat Dialog Drawer */}
      {isOpen && (
        <div
          className={`fixed bottom-24 md:bottom-24 ${isRtl ? 'left-4 md:left-8' : 'right-4 md:right-8'} z-50 w-[92vw] sm:w-[420px] max-h-[620px] h-[80vh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-5`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-800 via-primary-700 to-secondary-600 text-white px-5 py-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
                <Bot className="w-6 h-6 text-gold-300" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base flex items-center gap-1.5">
                  {t('common.aiAssistant')}
                  <Sparkles className="w-3.5 h-3.5 text-gold-300" />
                </h3>
                <p className="text-[11px] text-primary-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {isAr ? 'متصل للإرشاد الطبي للعيادة' : 'Online Clinic Guidance'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/20 active:scale-95 text-white/90 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Medical Notice */}
          <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800/50 px-4 py-2 flex items-center gap-2 text-[11px] text-amber-800 dark:text-amber-300 leading-tight">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>{t('common.aiDisclaimer')}</span>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/60 dark:bg-slate-950/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs md:text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-primary-700 to-secondary-600 text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-none whitespace-pre-line'
                  }`}
                >
                  {msg.text}

                  {/* High-Contrast Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-2">
                      {msg.actions.map((act, idx) => (
                        act.external ? (
                          <a
                            key={idx}
                            href={act.external}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-sm transition-colors"
                          >
                            <span>{act.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <Link
                            key={idx}
                            to={act.link}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-700 hover:bg-primary-800 text-white text-[11px] font-bold shadow-sm transition-colors"
                          >
                            <span>{act.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        )
                      ))}
                    </div>
                  )}
                </div>

                {/* Suggestions Pills */}
                {msg.suggestions && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(sug)}
                        className="text-[11px] bg-white dark:bg-slate-800 hover:bg-primary-700 hover:text-white text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600 px-3 py-1.5 rounded-full font-bold transition-colors text-start shadow-xs"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}

                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {msg.time}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-2xl w-fit">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('ai.inputPlaceholder')}
              className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-xs md:text-sm px-4 py-2.5 rounded-2xl border border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2.5 rounded-2xl bg-primary-700 hover:bg-primary-600 disabled:opacity-40 text-white shadow-md active:scale-95 transition-all"
              aria-label={t('ai.send')}
            >
              <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
