import { COMPANY_INFO } from '@/data/siteData';

export function WhatsAppButton() {
  return (
    <a
      className="fixed right-[22px] bottom-[22px] max-[640px]:right-[16px] max-[640px]:bottom-[16px] w-[58px] h-[58px] max-[640px]:w-[52px] max-[640px]:h-[52px] rounded-full bg-[#25D366] grid place-items-center shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] z-[60]"
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
    >
      <svg className="w-[30px] h-[30px] text-white" aria-hidden="true">
        <use href="#i-wa" />
      </svg>
    </a>
  );
}
