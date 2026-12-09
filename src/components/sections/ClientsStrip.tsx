import { CLIENTS } from '@/data/siteData';

export function ClientsStrip() {
  return (
    <div className="py-[36px] border-b border-line bg-white">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] flex items-center gap-[40px] max-[640px]:gap-[14px] flex-wrap justify-between">
        <p className="font-mono text-[12px] tracking-[0.14em] text-mut uppercase">
          Trusted supplier to
        </p>
        <div className="flex gap-[16px] flex-wrap max-[640px]:w-full max-[640px]:flex-nowrap max-[380px]:flex-wrap max-[640px]:gap-[8px]">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="border border-line rounded-[12px] px-[22px] py-[12px] flex items-baseline gap-[12px] max-[640px]:flex-1 max-[380px]:flex-[1_1_calc(50%-4px)] max-[640px]:min-w-0 max-[640px]:flex-col max-[640px]:gap-[2px] max-[640px]:px-[12px] max-[640px]:py-[10px] max-[640px]:items-start"
            >
              <b className="text-[20px] max-[640px]:text-[16px] font-extrabold tracking-[0.02em] text-navy-dd">
                {client.name}
              </b>
              <span className="text-[12.5px] max-[640px]:text-[11.5px] text-mut">
                {client.parts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
