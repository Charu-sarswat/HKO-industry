import type { CSSProperties } from 'react';
import { ORG_LEVELS, TEAM_BARS } from '@/data/siteData';

export function TeamSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px]">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] grid grid-cols-[1fr_1.1fr] max-[1060px]:grid-cols-1 gap-[60px] max-[640px]:gap-[36px] items-center">
        <div className="rv">
          <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
            Our people
          </span>
          <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
            103 professionals, <em className="not-italic text-red">one</em> standard.
          </h2>
          <p className="text-ink-2 text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            A lean structure that keeps decisions close to the shop floor.
          </p>
          <div className="grid gap-[14px] mt-[30px]">
            {TEAM_BARS.map((bar) => (
              <div
                className="grid grid-cols-[200px_1fr_40px] max-[640px]:grid-cols-[120px_1fr_28px] max-[380px]:grid-cols-[105px_1fr_26px] gap-[14px] max-[640px]:gap-[10px] items-center text-[14.5px] max-[640px]:text-[13px] font-semibold text-ink-2"
                key={bar.department}
              >
                {bar.department}
                <i
                  className="bar-fill h-[10px] rounded-[5px] bg-line relative overflow-hidden"
                  style={{ '--w': bar.width } as CSSProperties}
                />
                <b className="text-right text-navy-dd">{bar.count}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-navy-dd rounded-[24px] p-[36px] max-[640px]:px-[14px] max-[640px]:py-[22px] text-white rv d1">
          {ORG_LEVELS.map((level, idx) => (
            <div
              className="org-lv flex justify-center gap-[10px] flex-wrap relative pb-[22px]"
              key={idx}
            >
              {level.map((role) => (
                <span
                  key={role}
                  className={`rounded-[10px] px-[14px] py-[9px] max-[640px]:px-[10px] max-[640px]:py-[7px] text-[13px] max-[640px]:text-[11.5px] font-semibold border ${
                    idx === 0
                      ? 'bg-red border-red'
                      : idx === 1 || idx === 2
                      ? 'bg-white/14 border-white/14'
                      : 'bg-white/7 border-white/14'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
