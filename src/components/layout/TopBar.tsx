import { COMPANY_INFO } from '@/data/siteData';

export function TopBar() {
  return (
    <div className="bg-navy-dd text-[#C5C8E0] text-[13px] max-[640px]:text-[12px] max-[400px]:text-[11px]">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] flex justify-between gap-[20px] min-h-[40px] max-[640px]:min-h-[36px] py-[6px] items-center">
        <div className="max-[1060px]:flex max-[1060px]:flex-wrap max-[1060px]:gap-x-[16px] max-[640px]:hidden">
          <span className="inline-flex gap-[8px] items-center mr-[22px] max-[1060px]:mr-0">
            <svg className="w-[14px] h-[14px] shrink-0 text-[#ff6b63]">
              <use href="#i-pin" />
            </svg>
            {COMPANY_INFO.addressShort}
          </span>
          <span className="inline-flex gap-[8px] items-center mr-[22px] max-[1060px]:mr-0 max-[640px]:hidden">
            <svg className="w-[14px] h-[14px] shrink-0 text-[#ff6b63]">
              <use href="#i-id" />
            </svg>
            GSTIN {COMPANY_INFO.gstin}
          </span>
        </div>
        <div className="shrink-0 max-[640px]:flex max-[640px]:flex-wrap max-[640px]:justify-between max-[640px]:gap-x-[12px] max-[640px]:gap-y-[4px] max-[640px]:w-full">
          <span className="inline-flex gap-[8px] items-center mr-[22px] max-[640px]:m-0 whitespace-nowrap">
            <svg className="w-[14px] h-[14px] shrink-0 text-[#ff6b63]">
              <use href="#i-ph" />
            </svg>
            {COMPANY_INFO.phone}
          </span>
          <span className="inline-flex gap-[8px] items-center mr-[22px] max-[1060px]:mr-0 max-[640px]:m-0 max-[640px]:inline-flex">
            <svg className="w-[14px] h-[14px] shrink-0 text-[#ff6b63]">
              <use href="#i-ml" />
            </svg>
            {COMPANY_INFO.email}
          </span>
        </div>
      </div>
    </div>
  );
}
