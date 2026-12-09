import { BAND_STATS, IMAGES } from '@/data/siteData';

export function StatsBand() {
  return (
    <div className="bg-navy-dd text-white p-0 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-center bg-cover opacity-[0.14]"
        style={{ backgroundImage: `url('${IMAGES.statsBandBg}')` }}
      />
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] relative grid grid-cols-5 max-[1060px]:grid-cols-3 max-[640px]:grid-cols-2">
        {BAND_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`px-[24px] py-[46px] max-[640px]:px-[14px] max-[640px]:py-[24px] max-[640px]:border-0 ${
              idx === 0
                ? 'border-0 pl-0 max-[640px]:pl-[14px]'
                : idx === 3
                ? 'border-l border-white/10 max-[1060px]:border-0 max-[1060px]:pl-0 max-[640px]:pl-[14px]'
                : 'border-l border-white/10'
            } ${idx === BAND_STATS.length - 1 ? 'max-[640px]:col-span-2' : ''}`}
          >
            <b className="text-[42px] max-[640px]:text-[32px] font-extrabold tracking-[-0.03em] block leading-none">
              {stat.value}
              {stat.unit ? <i className="not-italic text-[#ff5a51]">{stat.unit}</i> : null}
            </b>
            <span className="block mt-[10px] text-[#B5B9D6] text-[14px]">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
