import { GALLERY_ITEMS, INFRASTRUCTURE_CARDS } from '@/data/siteData';

export function InfrastructureSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px] bg-bg" id="infrastructure">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px]">
        <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[46px] max-[640px]:mb-[28px]">
          <div>
            <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
              Infrastructure and utilities
            </span>
            <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
              A plant built to run <em className="not-italic text-red">without interruption</em>
            </h2>
          </div>
          <p className="text-ink-2 text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            Power backup, compressed air, cooling and material handling, sized for round-the-clock
            production.
          </p>
        </div>
        <div className="grid grid-cols-4 max-[1060px]:grid-cols-2 max-[380px]:grid-cols-1 gap-[18px] max-[640px]:gap-[12px]">
          {INFRASTRUCTURE_CARDS.map((card) => (
            <div
              data-tilt="10"
              className={`relative overflow-hidden bg-white rounded-[18px] p-[24px] max-[640px]:px-[16px] max-[640px]:py-[18px] border border-line rv${
                card.delayClass ? ` ${card.delayClass}` : ''
              }`}
              key={card.title}
            >
              <svg className="w-[34px] h-[34px] max-[640px]:w-[28px] max-[640px]:h-[28px] text-red">
                <use href={card.icon} />
              </svg>
              <b className="block text-[26px] max-[640px]:text-[20px] font-extrabold text-navy mt-[16px] tracking-[-0.02em] leading-[1.1]">
                {card.title}
              </b>
              <span className="text-[14px] max-[640px]:text-[12.5px] text-mut block mt-[6px]">
                {card.subtitle}
              </span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-[220px_220px] max-[1060px]:grid-cols-2 max-[1060px]:grid-rows-[240px_180px_180px] max-[640px]:grid-cols-2 max-[640px]:grid-rows-[200px_140px_140px] gap-[16px] max-[640px]:gap-[12px] mt-[40px] rv">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              data-tilt="8"
              key={item.label}
              className={`rounded-[18px] overflow-hidden relative shadow-[0_18px_34px_-20px_rgba(15,18,54,0.55)] ${
                idx === 0 ? 'row-span-2 max-[1060px]:col-span-2 max-[1060px]:row-auto' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute left-[14px] bottom-[12px] bg-[rgba(15,18,54,0.78)] text-white text-[12.5px] font-semibold px-[11px] py-[6px] rounded-[8px] backdrop-blur-[4px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
