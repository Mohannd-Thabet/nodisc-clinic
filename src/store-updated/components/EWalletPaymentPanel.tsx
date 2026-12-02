import { useState, type ChangeEvent } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  ImagePlus,
  Lightbulb,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import { formatPrice, type CurrencyCode } from '../data/pharmacyData';

export type WalletId = 'kuraimi' | 'jawali' | 'jeeb' | 'onecash' | 'floosak';

export interface WalletOption {
  id: WalletId;
  shortName: string;
  fullName: string;
  accountNumber: string;
  beneficiary: string;
}

export const WALLET_OPTIONS: WalletOption[] = [
  {
    id: 'kuraimi',
    shortName: 'الكريمي حاسب',
    fullName: 'الكريمي حاسب — بنك الكريمي للتمويل الأصغر',
    accountNumber: '784545908',
    beneficiary: 'متجر نوديسك — مبيعات المتجر',
  },
  {
    id: 'jawali',
    shortName: 'محفظة جوالي',
    fullName: 'محفظة جوالي — Jawali',
    accountNumber: '772070207',
    beneficiary: 'متجر نوديسك — مبيعات المتجر',
  },
  {
    id: 'jeeb',
    shortName: 'محفظة جيب',
    fullName: 'محفظة جيب — Jeeb (بنك التضامن)',
    accountNumber: '772070207',
    beneficiary: 'متجر نوديسك — مبيعات المتجر',
  },
  {
    id: 'onecash',
    shortName: 'محفظة ون كاش',
    fullName: 'محفظة ون كاش — ONE Cash',
    accountNumber: '772070207',
    beneficiary: 'متجر نوديسك — مبيعات المتجر',
  },
  {
    id: 'floosak',
    shortName: 'محفظة فلوسك',
    fullName: 'محفظة فلوسك — Floosak',
    accountNumber: '772070207',
    beneficiary: 'متجر نوديسك — مبيعات المتجر',
  },
];

const WALLET_LOGO_MAP: Record<WalletId, string> = {
  kuraimi: '/assets/wallets/kuraimi.jpg',
  jawali: '/assets/wallets/jawali.jpg',
  jeeb: '/assets/wallets/jeeb.jpg',
  onecash: '/assets/wallets/onecash.jpg',
  floosak: '/assets/wallets/flousak.jpg',
};

export function WalletEmblem({ id, className = 'h-10 w-10' }: { id: WalletId; className?: string }) {
  const logoSrc = WALLET_LOGO_MAP[id];
  return (
    <span className={`inline-flex items-center justify-center rounded-full bg-white p-0.5 shadow-sm border border-slate-200 overflow-hidden shrink-0 ${className}`}>
      <img
        src={logoSrc}
        alt={id}
        className="w-full h-full object-cover rounded-full"
      />
    </span>
  );
}

interface EWalletPaymentPanelProps {
  selectedWalletId: WalletId;
  onSelectWallet: (id: WalletId) => void;
  senderName: string;
  onSenderNameChange: (val: string) => void;
  transferRef: string;
  onTransferRefChange: (val: string) => void;
  receiptPreview: string | null;
  receiptFileName: string;
  onReceiptChange: (dataUrl: string | null, fileName: string) => void;
  sendViaWhatsapp: boolean;
  onToggleSendViaWhatsapp: (val: boolean) => void;
  totalItemsCount: number;
  totalYer: number;
  currency: CurrencyCode;
}

export function EWalletPaymentPanel({
  selectedWalletId,
  onSelectWallet,
  senderName,
  onSenderNameChange,
  transferRef,
  onTransferRefChange,
  receiptPreview,
  receiptFileName,
  onReceiptChange,
  sendViaWhatsapp,
  onToggleSendViaWhatsapp,
  totalItemsCount,
  totalYer,
  currency,
}: EWalletPaymentPanelProps) {
  const [copied, setCopied] = useState(false);

  const selectedWallet =
    WALLET_OPTIONS.find((w) => w.id === selectedWalletId) ?? WALLET_OPTIONS[2];

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(selectedWallet.accountNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const temp = document.createElement('input');
      temp.value = selectedWallet.accountNumber;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const rawDataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          onReceiptChange(rawDataUrl, file.name);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        onReceiptChange(canvas.toDataURL('image/jpeg', 0.8), file.name);
      };
      img.onerror = () => {
        onReceiptChange(rawDataUrl, file.name);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const whatsappMessage = encodeURIComponent(
    `مرحباً متجر نوديسك،\nأرغب بتأكيد تحويل طلب عبر ${selectedWallet.shortName} (${selectedWallet.accountNumber}).\nاسم المحول: ${senderName.trim() || 'غير محدد'}\nرقم العملية: ${transferRef.trim() || 'مرفق في الإشعار'}\nإجمالي الفاتورة: ${formatPrice(totalYer, currency)}`
  );
  const whatsappUrl = `https://wa.me/967772070207?text=${whatsappMessage}`;

  return (
    <div className="space-y-4 pt-1">
      {/* Wallet Picker Header matching Screenshot */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#292933]">
          <CreditCard className="h-4 w-4 text-[#0284C7]" />
          <span>اختر المحفظة الإلكترونية التي ترغب بالتحويل عبرها:</span>
        </div>
        <span className="rounded-md bg-[#E9F5E3] px-2.5 py-0.5 text-[11px] font-extrabold text-[#039D55]">
          بدون عمولة تحويل
        </span>
      </div>

      {/* Wallets Grid matching Screenshot */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {WALLET_OPTIONS.map((wallet) => {
          const isSelected = wallet.id === selectedWallet.id;
          return (
            <button
              key={wallet.id}
              type="button"
              onClick={() => onSelectWallet(wallet.id)}
              aria-pressed={isSelected}
              className={`relative flex flex-col items-center justify-center rounded-xl border bg-white px-2.5 py-3 text-center transition-all ${
                isSelected
                  ? 'border-2 border-[#0EA5E9] bg-[#F0FAFF] shadow-sm'
                  : 'border-[#EAECF0] hover:border-[#6CBE45]'
              }`}
            >
              {isSelected && (
                <span className="absolute left-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#006464] text-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
              )}
              <WalletEmblem id={wallet.id} className="h-10 w-10" />
              <span className="mt-2 text-xs font-extrabold text-[#292933]">
                {wallet.shortName}
              </span>
              <span className="font-tabular mt-0.5 text-[11px] font-semibold text-[#667085]">
                {wallet.accountNumber}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Wallet Copyable Details Box matching Screenshot */}
      <div className="rounded-2xl border-2 border-[#38BDF8] bg-[#F4FAFD] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <WalletEmblem id={selectedWallet.id} className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-[11px] font-semibold text-[#667085]">
                المحفظة المختارة للتحويل:
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#292933]">
                {selectedWallet.fullName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyNumber}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold shadow-sm transition-colors ${
              copied
                ? 'border-[#6CBE45] bg-[#E9F5E3] text-[#039D55]'
                : 'border-[#EAECF0] bg-white text-[#292933] hover:border-[#0EA5E9] hover:text-[#0284C7]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>نسخ الرقم</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-[#EAECF0] bg-white p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#667085]">رقم المحفظة / الهاتف:</span>
            <span className="font-tabular text-sm font-extrabold text-[#006464]">
              {selectedWallet.accountNumber}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[#F2F4F7] pt-2">
            <span className="text-[#667085]">اسم المستفيد:</span>
            <span className="font-bold text-[#292933]">
              {selectedWallet.beneficiary}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-[#EAECF0] bg-white/80 p-3 text-[11px] leading-relaxed text-[#475467]">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
          <p>
            <span className="font-extrabold text-[#D97706]">تعليمات التحويل: </span>
            يرجى تحويل مبلغ الفاتورة إلى الرقم الموضح أعلاه، ثم إدخال بيانات التحويل
            وإرفاق صورة الإشعار أدناه، أو إرسال صورة إشعار التحويل عبر الواتساب (
            <span className="font-tabular font-bold">772070207</span>) لتجهيز
            وشحن طلبك فوراً.
          </p>
        </div>
      </div>

      {/* Transfer Proof Form: Sender Name + Transaction Ref + Receipt Image / WhatsApp */}
      <div className="rounded-xl border border-[#EAECF0] bg-white p-4 space-y-3.5">
        <p className="text-xs font-extrabold text-[#292933]">
          بيانات وتأكيد التحويل
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="wallet-sender-name"
              className="mb-1 block text-[11px] font-bold text-[#475467]"
            >
              اسم المحوّل
            </label>
            <input
              id="wallet-sender-name"
              type="text"
              value={senderName}
              onChange={(e) => onSenderNameChange(e.target.value)}
              placeholder="الاسم كما في التحويل"
              className="h-10 w-full rounded-lg border border-[#D0D5DD] bg-white px-3 text-xs font-semibold text-[#292933] focus:border-[#6CBE45] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="wallet-transfer-ref"
              className="mb-1 block text-[11px] font-bold text-[#475467]"
            >
              رقم عملية التحويل / المرجع
            </label>
            <input
              id="wallet-transfer-ref"
              type="text"
              value={transferRef}
              onChange={(e) => onTransferRefChange(e.target.value)}
              placeholder="مثال: 48291034"
              className="font-tabular h-10 w-full rounded-lg border border-[#D0D5DD] bg-white px-3 text-xs font-semibold text-[#292933] focus:border-[#6CBE45] focus:outline-none"
            />
          </div>
        </div>

        {/* Receipt Upload OR Send via WhatsApp */}
        <div className="space-y-2.5">
          <label className="block text-[11px] font-bold text-[#475467]">
            صورة إشعار التحويل (أو الإرسال عبر واتساب)
          </label>

          {receiptPreview ? (
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#6CBE45] bg-[#E9F5E3]/45 p-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={receiptPreview}
                  alt="معاينة إشعار التحويل"
                  className="h-12 w-12 shrink-0 rounded-md border border-[#EAECF0] object-cover bg-white"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-[#006464]">
                    {receiptFileName || 'صورة إشعار التحويل'}
                  </p>
                  <p className="text-[11px] text-[#039D55]">
                    تم إرفاق صورة الإشعار بنجاح
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onReceiptChange(null, '')}
                aria-label="حذف صورة الإشعار"
                className="rounded-md p-1.5 text-[#667085] hover:bg-[#FEE4E2] hover:text-[#B42318]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#D0D5DD] bg-[#F9FAFB] px-3 py-3 text-xs font-bold text-[#475467] transition-colors hover:border-[#6CBE45] hover:bg-[#E9F5E3]/30 hover:text-[#006464]">
              <ImagePlus className="h-4 w-4 text-[#6CBE45]" />
              <span>رفع صورة إشعار التحويل من الجهاز</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#475467]">
              <input
                type="checkbox"
                checked={sendViaWhatsapp}
                onChange={(e) => onToggleSendViaWhatsapp(e.target.checked)}
                className="h-4 w-4 rounded border-[#D0D5DD] accent-[#6CBE45]"
              />
              <span>أو إرسال الإشعار عبر الواتساب لاحقاً</span>
            </label>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onToggleSendViaWhatsapp(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>إرسال الإشعار عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>

      {/* Selected Payment Summary Box matching Screenshot */}
      <div className="rounded-xl border border-[#B2DDFF] bg-[#F4FAFD] p-3.5 space-y-2 text-xs">
        <p className="font-extrabold text-[#292933]">ملخص الدفع المحدد:</p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#667085]">وسيلة الدفع:</span>
          <span className="font-extrabold text-[#292933]">
            {selectedWallet.shortName} ({selectedWallet.accountNumber})
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#667085]">عدد المنتجات:</span>
          <span className="font-tabular font-bold text-[#292933]">
            {totalItemsCount}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-[#D1E9FF] pt-2">
          <span className="font-extrabold text-[#292933]">إجمالي الفاتورة:</span>
          <span className="font-tabular text-sm font-extrabold text-[#039D55]">
            {formatPrice(totalYer, currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
