import { useState, type FormEvent } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import type { CustomerProfile } from '../data/pharmacyData';
import { AuraSelect } from './AuraSelect';

const YEMEN_GOVERNORATES = [
  'صنعاء - أمانة العاصمة',
  'صنعاء - حدة',
  'عدن',
  'تعز',
  'حضرموت - المكلا',
  'إب',
  'الحديدة',
  'ذمار',
  'مأرب',
  'المحويت',
  'حجة',
  'لحج',
  'أبين',
  'شبوة',
];

function YemenFlagIcon() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 shrink-0 rounded-[2px] border border-[#EAECF0]"
      aria-hidden="true"
    >
      <rect width="24" height="5.33" y="0" fill="#CE1126" />
      <rect width="24" height="5.33" y="5.33" fill="#FFFFFF" />
      <rect width="24" height="5.34" y="10.66" fill="#000000" />
    </svg>
  );
}

function NodsecLargeLogo() {
  return (
    <div className="mt-10 flex flex-col items-center justify-center select-none">
      <div className="flex items-center gap-3.5">
        <img
          src="/assets/aistudio/file_00000000635c8211a409b399c126ff23_392bc3ef.png"
          alt="شعار نودسيك كلينك"
          referrerPolicy="no-referrer"
          className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-contain"
        />
        <div className="text-right leading-none">
          <span className="block text-2xl sm:text-3xl font-black tracking-tight text-[#292933]">
            نودسيك كلينك
          </span>
          <span className="mt-1.5 block text-xs sm:text-sm font-extrabold tracking-[0.2em] text-[#6CBE45]">
            NODSEC CLINIC
          </span>
        </div>
      </div>
    </div>
  );
}

interface LoginPageViewProps {
  redirectNotice?: string | null;
  onLoginSuccess: (profile: CustomerProfile) => void;
  onSwitchToRegister: () => void;
}

export function LoginPageView({
  redirectNotice,
  onLoginSuccess,
  onSwitchToRegister,
}: LoginPageViewProps) {
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      setError('يرجى إدخال رقم هاتف صحيح.');
      return;
    }
    if (!password || password.length < 6) {
      setError('يرجى إدخال كلمة المرور (6 أحرف أو أرقام على الأقل).');
      return;
    }

    setError('');
    const storedName = (() => {
      try {
        const raw = localStorage.getItem('nodsec_registered_account_v1');
        if (raw) {
          const parsed = JSON.parse(raw) as { name?: string; phone?: string };
          if (parsed.phone === cleanPhone && parsed.name) return parsed.name;
        }
      } catch {
        // Ignore
      }
      return '';
    })();

    onLoginSuccess({
      name: storedName || `عميل نودسيك كلينك (${cleanPhone.slice(-4)})`,
      phone: cleanPhone,
      city: city || 'صنعاء - حدة',
      address: '',
      loggedIn: true,
    });
  };

  return (
    <main className="min-h-[78vh] bg-[#F7F8FA] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-[460px]">
        <div className="rounded-xl border border-[#EAECF0] bg-white px-6 py-8 sm:px-8 shadow-sm">
          <h1 className="text-center text-xl sm:text-2xl font-extrabold text-[#6CBE45]">
            مرحباً بعودتك !
          </h1>
          <p className="mt-1.5 text-center text-xs sm:text-sm text-[#667085]">
            تسجيل الدخول إلى حسابك.
          </p>

          {redirectNotice && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#6CBE45]/40 bg-[#E9F5E3] px-3.5 py-2.5 text-xs font-bold text-[#006464]">
              <Info className="h-4 w-4 shrink-0 text-[#6CBE45]" />
              <span>{redirectNotice}</span>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-[#F97066] bg-[#FEE4E2] px-3.5 py-2.5 text-xs font-semibold text-[#B42318]">
              {error}
            </div>
          )}

          {forgotMessage && (
            <div className="mt-4 rounded-lg border border-[#6CBE45]/40 bg-[#F5FBF2] px-3.5 py-2.5 text-xs font-semibold text-[#006464]">
              {forgotMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* المحافظة */}
            <div>
              <label
                htmlFor="login-city"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                المحافظة
              </label>
              <AuraSelect
                id="login-city"
                ariaLabel="المحافظة"
                placeholder="اختر المحافظة"
                value={city}
                options={YEMEN_GOVERNORATES.map((gov) => ({
                  value: gov,
                  label: gov,
                }))}
                onChange={setCity}
                buttonClassName="rounded-md"
              />
            </div>

            {/* الهاتف مع +967 وعلم اليمن */}
            <div>
              <label
                htmlFor="login-phone"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                الهاتف
              </label>
              <div className="flex h-11 w-full items-center overflow-hidden rounded-md border border-[#D0D5DD] bg-white focus-within:border-[#6CBE45]">
                <input
                  id="login-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="712 345 678"
                  dir="ltr"
                  className="font-tabular h-full flex-1 bg-transparent px-3.5 text-right text-sm text-[#292933] placeholder:text-[#98A2B3] focus:outline-none"
                />
                <div className="flex h-full shrink-0 items-center gap-1.5 border-r border-[#EAECF0] bg-[#F9FAFB] px-3 text-xs font-bold text-[#475467]">
                  <YemenFlagIcon />
                  <span className="font-tabular" dir="ltr">
                    +967
                  </span>
                  <ChevronDown className="h-3 w-3 text-[#667085]" />
                </div>
              </div>
            </div>

            {/* كلمة المرور */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                كلمة المرور
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                className="h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] placeholder:text-[#98A2B3] focus:border-[#6CBE45] focus:outline-none"
              />
            </div>

            {/* تذكرني & هل نسيت كلمة السر؟ */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[#667085]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D0D5DD] accent-[#6CBE45]"
                />
                <span>تذكرني</span>
              </label>

              <button
                type="button"
                onClick={() =>
                  setForgotMessage(
                    'لإعادة تعيين كلمة المرور، تواصل مع دعم نودسيك كلينك أو أدخل رقم هاتفك لإرسال رمز التحقق.'
                  )
                }
                className="font-medium text-[#667085] underline underline-offset-4 hover:text-[#6CBE45]"
              >
                هل نسيت كلمة السر؟
              </button>
            </div>

            {/* Green Pill Login Button */}
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-[#6CBE45] py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#039D55]"
            >
              تسجيل الدخول
            </button>
          </form>

          {/* ليس لديك حساب؟ سجل الان */}
          <div className="mt-5 text-center">
            <p className="text-xs text-[#667085]">ليس لديك حساب؟</p>
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="mt-1 text-xs font-extrabold text-[#6CBE45] hover:underline"
            >
              سجل الان
            </button>
          </div>
        </div>

        <NodsecLargeLogo />
      </div>
    </main>
  );
}

interface RegisterPageViewProps {
  redirectNotice?: string | null;
  onRegisterSuccess: (profile: CustomerProfile) => void;
  onSwitchToLogin: () => void;
}

export function RegisterPageView({
  redirectNotice,
  onRegisterSuccess,
  onSwitchToLogin,
}: RegisterPageViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!name.trim()) {
      setError('يرجى إدخال الاسم الكامل.');
      return;
    }
    if (!cleanPhone || cleanPhone.length < 7) {
      setError('يرجى إدخال رقم هاتف صحيح.');
      return;
    }
    if (!city) {
      setError('يرجى اختيار المحافظة.');
      return;
    }
    if (password.length < 6) {
      setError('يجب أن تحتوي كلمة المرور على 6 أرقام أو أحرف على الأقل.');
      return;
    }
    if (password !== confirmPassword) {
      setError('تأكيد كلمة المرور غير مطابق.');
      return;
    }
    if (!agreedTerms) {
      setError('يرجى الموافقة على الأحكام والشروط لإتمام التسجيل.');
      return;
    }

    setError('');
    try {
      localStorage.setItem(
        'nodsec_registered_account_v1',
        JSON.stringify({ name: name.trim(), phone: cleanPhone, email: email.trim(), city })
      );
    } catch {
      // Ignore
    }

    onRegisterSuccess({
      name: name.trim(),
      phone: cleanPhone,
      city,
      address: '',
      loggedIn: true,
    });
  };

  return (
    <main className="min-h-[78vh] bg-[#F7F8FA] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-[460px]">
        <div className="rounded-xl border border-[#EAECF0] bg-white px-6 py-8 sm:px-8 shadow-sm">
          <h1 className="text-center text-xl sm:text-2xl font-extrabold text-[#6CBE45]">
            إنشاء حساب.
          </h1>

          {redirectNotice && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#6CBE45]/40 bg-[#E9F5E3] px-3.5 py-2.5 text-xs font-bold text-[#006464]">
              <Info className="h-4 w-4 shrink-0 text-[#6CBE45]" />
              <span>{redirectNotice}</span>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-[#F97066] bg-[#FEE4E2] px-3.5 py-2.5 text-xs font-semibold text-[#B42318]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* الاسم الكامل */}
            <div>
              <label
                htmlFor="reg-name"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                الاسم الكامل
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="الاسم الكامل"
                className="h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] placeholder:text-[#98A2B3] focus:border-[#6CBE45] focus:outline-none"
              />
            </div>

            {/* الهاتف */}
            <div>
              <label
                htmlFor="reg-phone"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                الهاتف
              </label>
              <div className="flex h-11 w-full items-center overflow-hidden rounded-md border border-[#D0D5DD] bg-white focus-within:border-[#6CBE45]">
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="712 345 678"
                  dir="ltr"
                  className="font-tabular h-full flex-1 bg-transparent px-3.5 text-right text-sm text-[#292933] placeholder:text-[#98A2B3] focus:outline-none"
                />
                <div className="flex h-full shrink-0 items-center gap-1.5 border-r border-[#EAECF0] bg-[#F9FAFB] px-3 text-xs font-bold text-[#475467]">
                  <YemenFlagIcon />
                  <span className="font-tabular" dir="ltr">
                    +967
                  </span>
                  <ChevronDown className="h-3 w-3 text-[#667085]" />
                </div>
              </div>
            </div>

            {/* البريد الالكتروني (خياري) */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <label
                  htmlFor="reg-email"
                  className="font-bold text-[#292933]"
                >
                  البريد الالكتروني
                </label>
                <span className="font-semibold text-[#667085]">خياري</span>
              </div>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الالكتروني"
                className="h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] placeholder:text-[#98A2B3] focus:border-[#6CBE45] focus:outline-none"
              />
            </div>

            {/* المحافظة */}
            <div>
              <label
                htmlFor="reg-city"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                المحافظة
              </label>
              <AuraSelect
                id="reg-city"
                ariaLabel="المحافظة"
                placeholder="اختر المحافظة"
                value={city}
                options={YEMEN_GOVERNORATES.map((gov) => ({
                  value: gov,
                  label: gov,
                }))}
                onChange={setCity}
                buttonClassName="rounded-md"
              />
            </div>

            {/* كلمة المرور */}
            <div>
              <label
                htmlFor="reg-password"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                كلمة المرور
              </label>
              <input
                id="reg-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                className="h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] placeholder:text-[#98A2B3] focus:border-[#6CBE45] focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-[#667085]">
                يجب أن تحتوي كلمة المرور على 6 أرقام على الأقل
              </p>
            </div>

            {/* تأكيد كلمة المرور */}
            <div>
              <label
                htmlFor="reg-confirm-password"
                className="mb-1.5 block text-xs font-bold text-[#292933]"
              >
                تأكيد كلمة المرور
              </label>
              <input
                id="reg-confirm-password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="تأكيد كلمة المرور"
                className="h-11 w-full rounded-md border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#292933] placeholder:text-[#98A2B3] focus:border-[#6CBE45] focus:outline-none"
              />
            </div>

            {/* بالتسجيل فإنك توافق على الأحكام والشروط */}
            <label className="flex cursor-pointer items-center justify-between gap-2 pt-1 text-xs">
              <span className="font-medium text-[#667085]">
                بالتسجيل فإنك توافق على{' '}
                <span className="font-bold text-[#6CBE45]">الأحكام والشروط</span>
              </span>
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="h-4 w-4 rounded border-[#D0D5DD] accent-[#6CBE45]"
              />
            </label>

            {/* Green Pill Register Button */}
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-[#6CBE45] py-3 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#039D55]"
            >
              إنشاء حساب
            </button>
          </form>

          {/* هل لديك حساب؟ تسجيل الدخول */}
          <div className="mt-5 text-center">
            <p className="text-xs text-[#667085]">هل لديك حساب؟</p>
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="mt-1 text-xs font-extrabold text-[#6CBE45] hover:underline"
            >
              تسجيل الدخول
            </button>
          </div>
        </div>

        <NodsecLargeLogo />
      </div>
    </main>
  );
}
