import { PROCESS_STEPS } from '@/data/siteData';

export function ProcessSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px] bg-navy-dd text-white">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px]">
        <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
          Process flow
        </span>
        <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px] text-white">
          Ten steps. <em className="not-italic text-red">Three</em> quality gates.
        </h2>
        <p className="text-[#B5B9D6] text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
          Each part passes inspection at receipt, after moulding and before dispatch. Rejects go
          back for rework or return to the supplier.
        </p>
        <div className="steps-counter grid grid-cols-5 max-[1060px]:grid-cols-2 max-[640px]:grid-cols-2 max-[380px]:grid-cols-1 gap-[16px] max-[640px]:gap-[10px] mt-[50px] max-[640px]:mt-[30px]">
          {PROCESS_STEPS.map((step) => (
            <div
              className={`st-item bg-white/5 border ${
                step.qcGate
                  ? 'border-[rgba(255,90,81,0.45)] st-qc'
                  : 'border-white/10'
              } rounded-[16px] px-[20px] py-[22px] max-[640px]:px-[13px] max-[640px]:py-[14px] relative transition-[0.3s] hover:bg-white/9 hover:border-[rgba(255,90,81,0.5)] rv${
                step.delayClass ? ` ${step.delayClass}` : ''
              }`}
              key={step.title}
            >
              <b className="text-[16px] max-[640px]:text-[14px] max-[640px]:leading-[1.3] block">
                {step.title}
              </b>
              <small className="text-[13px] max-[640px]:text-[12px] text-[#A9AED0] block mt-[6px] leading-[1.5]">
                {step.description}
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
