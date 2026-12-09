import { IMAGES } from '@/data/siteData';

export function AboutSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px]" id="about">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] grid grid-cols-[1fr_1.05fr] max-[1060px]:grid-cols-1 gap-[70px] max-[1060px]:gap-[44px] max-[640px]:gap-[32px] items-center">
        <div className="relative [perspective:1200px] max-[1060px]:max-w-[540px] max-[1060px]:mx-auto max-[1060px]:w-full rv">
          <div
            data-tilt="8"
            className="rounded-[22px] relative overflow-hidden"
          >
            <img
              src={IMAGES.aboutOperator}
              alt="Operator at an HKO injection moulding machine"
              loading="lazy"
              decoding="async"
              className="rounded-[22px] aspect-[4/4.3] object-cover w-full"
            />
          </div>
          <div className="[transform:translateZ(60px)] z-[6] absolute right-[-20px] max-[1060px]:right-[10px] bottom-[30px] max-[640px]:bottom-[14px] bg-red text-white rounded-[18px] px-[24px] py-[22px] max-[640px]:px-[18px] max-[640px]:py-[16px] shadow-[0_24px_50px_-20px_rgba(225,37,27,0.7)]">
            <b className="text-[44px] max-[640px]:text-[34px] font-extrabold block leading-none tracking-[-0.03em]">
              2018
            </b>
            <span className="text-[13px] opacity-90">
              Journey began as
              <br />
              Hare Krishna Overseas
            </span>
          </div>
        </div>
        <div className="rv d1">
          <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
            About HKO
          </span>
          <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
            A dependable moulding partner for <em className="not-italic text-red">OEMs</em> across India.
          </h2>
          <p className="text-ink-2 mt-[16px]">
            HKO began in 2018 as Hare Krishna Overseas, with one goal: precision-engineered plastic
            injection moulding. In 2024 it became HKO Industries Private Limited, with stronger
            capabilities and a wider outlook.
          </p>
          <p className="text-ink-2 mt-[16px]">
            From our plant at IMT Bawal, Rewari, we manufacture, supply and export precision moulded
            components. Servo-based moulding, modern production lines and stage-wise inspection keep
            every part consistent, durable and finished to standard.
          </p>
          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-[16px] mt-[30px]">
            <div className="bg-bg rounded-[16px] p-[22px] border-l-4 border-navy">
              <h3 className="text-[15px] text-navy-dd mb-[6px] font-bold">Our Mission</h3>
              <p className="text-[14px] m-0 text-ink-2">
                Deliver precision-driven moulding with consistent quality, and build lasting
                partnerships through innovation and reliability.
              </p>
            </div>
            <div className="bg-bg rounded-[16px] p-[22px] border-l-4 border-red">
              <h3 className="text-[15px] text-navy-dd mb-[6px] font-bold">Our Vision</h3>
              <p className="text-[14px] m-0 text-ink-2">
                Become a global leader in injection moulding and plastic component manufacturing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
