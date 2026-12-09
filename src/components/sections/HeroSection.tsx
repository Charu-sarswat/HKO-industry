import { IMAGES } from '@/data/siteData';

export function HeroSection() {
  return (
    <section
      className="pt-[64px] pb-[90px] max-[640px]:pt-[34px] max-[640px]:pb-[60px] bg-gradient-to-b from-white to-bg relative overflow-hidden before:content-[''] before:absolute before:right-[-180px] before:top-[-200px] before:w-[620px] before:h-[620px] before:rounded-full before:bg-[radial-gradient(circle,rgba(38,44,110,0.08),transparent_65%)]"
      id="home"
    >
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] grid grid-cols-[1.02fr_1fr] max-[1060px]:grid-cols-1 gap-[60px] max-[640px]:gap-[36px] items-center relative">
        <div>
          <div className="flex gap-[10px] flex-wrap rv">
            <span className="inline-flex items-center gap-[9px] bg-white border border-line rounded-full py-[7px] pr-[14px] pl-[8px] text-[13px] font-bold text-navy shadow-(--shadow-card)">
              <b className="w-[26px] h-[26px] rounded-full bg-navy text-white grid place-items-center">
                <svg className="w-[14px] h-[14px]">
                  <use href="#i-ok" />
                </svg>
              </b>
              IATF 16949:2016
            </span>
            <span className="inline-flex items-center gap-[9px] bg-white border border-line rounded-full py-[7px] pr-[14px] pl-[8px] text-[13px] font-bold text-navy shadow-(--shadow-card)">
              <b className="w-[26px] h-[26px] rounded-full bg-navy text-white grid place-items-center">
                <svg className="w-[14px] h-[14px]">
                  <use href="#i-ok" />
                </svg>
              </b>
              ISO 9001:2015
            </span>
          </div>
          <h1 className="text-[clamp(40px,5.2vw,68px)] max-[640px]:text-[36px] max-[400px]:text-[31px] leading-[1.02] font-extrabold tracking-[-0.035em] mt-[26px] mb-[22px] max-[640px]:mt-[18px] max-[640px]:mb-[16px] text-navy-dd rv d1">
            Precision in every part. <em className="not-italic text-red relative">Performance</em> in every machine.
          </h1>
          <p className="text-[18px] max-[640px]:text-[16px] text-ink-2 max-w-[540px] rv d2">
            Injection moulded plastic parts and sub-assemblies for battery and automotive OEMs,
            made on 28 servo-driven machines at our IMT Bawal plant.
          </p>
          <div className="flex gap-[14px] mt-[34px] max-[640px]:mt-[24px] flex-wrap rv d3">
            <a
              href="#contact"
              className="inline-flex items-center gap-[10px] px-[26px] py-[15px] rounded-[10px] font-bold text-[15px] transition-[0.25s] border-2 border-transparent cursor-pointer bg-red text-white shadow-[0_12px_26px_-12px_rgba(225,37,27,0.7)] hover:bg-red-d hover:-translate-y-[2px] max-[640px]:flex-[1_1_100%] max-[640px]:justify-center max-[640px]:px-[16px] max-[640px]:py-[15px] max-[640px]:whitespace-nowrap"
            >
              Request a Quote
              <svg className="w-[18px] h-[18px]">
                <use href="#i-ar" />
              </svg>
            </a>
            <a
              href="#capabilities"
              className="inline-flex items-center gap-[10px] px-[26px] py-[15px] rounded-[10px] font-bold text-[15px] transition-[0.25s] border-2 border-line bg-white text-navy hover:border-navy cursor-pointer max-[640px]:flex-[1_1_100%] max-[640px]:justify-center max-[640px]:px-[16px] max-[640px]:py-[15px] max-[640px]:whitespace-nowrap"
            >
              Explore Capabilities
            </a>
          </div>
          <div className="grid grid-cols-3 gap-[24px] max-[640px]:gap-[12px] mt-[46px] max-[640px]:mt-[32px] pt-[30px] max-[640px]:pt-[22px] border-t border-line max-w-[540px] rv d3">
            <div>
              <b className="block text-[34px] max-[640px]:text-[23px] max-[640px]:whitespace-nowrap font-extrabold text-navy tracking-[-0.03em] leading-none">
                28
              </b>
              <span className="text-[13.5px] max-[640px]:text-[12px] text-mut block mt-[8px]">
                Moulding machines
              </span>
            </div>
            <div>
              <b className="block text-[34px] max-[640px]:text-[23px] max-[640px]:whitespace-nowrap font-extrabold text-navy tracking-[-0.03em] leading-none">
                80–360T
              </b>
              <span className="text-[13.5px] max-[640px]:text-[12px] text-mut block mt-[8px]">
                Tonnage range
              </span>
            </div>
            <div>
              <b className="block text-[34px] max-[640px]:text-[23px] max-[640px]:whitespace-nowrap font-extrabold text-navy tracking-[-0.03em] leading-none">
                103
              </b>
              <span className="text-[13.5px] max-[640px]:text-[12px] text-mut block mt-[8px]">
                Skilled people
              </span>
            </div>
          </div>
        </div>
        <div className="relative [perspective:1400px] max-[1060px]:max-w-[600px] max-[1060px]:mx-auto max-[1060px]:w-full rv d2">
          <div
            className="[--bx:3deg] [--by:-8deg] max-[640px]:[--bx:2deg] max-[640px]:[--by:-4deg] rounded-[24px] overflow-hidden shadow-[0_40px_80px_-36px_rgba(15,18,54,0.55)] aspect-[1/1.04] relative after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:from-45% after:to-[rgba(15,18,54,0.75)]"
            data-tilt="7"
          >
            <img
              src={IMAGES.heroShopFloor}
              alt="HKO moulding shop floor"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute [transform:translateZ(40px)] left-[26px] bottom-[24px] right-[26px] text-white z-[2] flex justify-between items-end gap-[12px]">
              <div>
                <small className="font-mono text-[11px] tracking-[0.14em] text-[#C5C8E0]">
                  MOULDING SHOP · IMT BAWAL
                </small>
                <b className="text-[20px] block">Built for high-volume precision</b>
              </div>
            </div>
          </div>
          <div className="animate-bob absolute bg-white rounded-[16px] shadow-(--shadow-card) px-[16px] py-[14px] flex items-center gap-[12px] z-[3] left-[-34px] max-[1060px]:left-[-8px] top-[40px] max-[640px]:hidden">
            <img
              src={IMAGES.heroFloatContainers}
              alt=""
              className="w-[58px] h-[58px] object-contain rounded-[10px]"
              style={{
                background: 'none',
                filter: 'drop-shadow(0 6px 6px rgba(15,18,54,.3))',
              }}
            />
            <div>
              <b className="block text-[14px] text-navy-dd">Battery containers</b>
              <small className="text-[12px] text-mut">Cases, lids and covers</small>
            </div>
          </div>
          <div
            className="animate-bob absolute bg-white rounded-[16px] shadow-(--shadow-card) px-[16px] py-[14px] flex items-center gap-[12px] z-[3] right-[-22px] max-[1060px]:right-[-8px] top-[46%] max-[640px]:hidden"
            style={{ animationDelay: '-3s' }}
          >
            <div className="text-[30px] font-extrabold text-red leading-none tracking-[-0.03em]">
              42
            </div>
            <div>
              <b className="block text-[14px] text-navy-dd">Live part numbers</b>
              <small className="text-[12px] text-mut">Across 3 OEM customers</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
