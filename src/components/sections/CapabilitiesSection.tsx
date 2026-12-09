import { CAPABILITY_CHIPS, MACHINE_CAPACITY, OPERATIONS } from '@/data/siteData';

export function CapabilitiesSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px]" id="capabilities">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px]">
        <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[46px] max-[640px]:mb-[28px]">
          <div>
            <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
              Machinery and capabilities
            </span>
            <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
              From raw material to <em className="not-italic text-red">finished</em> sub-assembly
            </h2>
          </div>
          <p className="text-ink-2 text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            Moulding, secondary operations and mould maintenance, all in one plant.
          </p>
        </div>
        <div className="grid grid-cols-[1.05fr_1fr] max-[1060px]:grid-cols-1 gap-[40px] mt-[10px]">
          <div className="bg-white border border-line rounded-[20px] overflow-hidden shadow-(--shadow-card) rv">
            <div className="bg-navy text-white px-[24px] max-[640px]:px-[16px] py-[20px] max-[640px]:py-[16px] flex justify-between items-center gap-[12px] flex-wrap">
              <b className="text-[17px] max-[640px]:text-[15px]">Injection Moulding Machine Capacity</b>
              <span className="font-mono text-[12px] text-[#C5C8E0]">80T TO 360T</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[14px] max-[640px]:text-[13px]">
                <thead>
                  <tr>
                    <th className="text-left font-mono text-[11px] tracking-[0.12em] text-mut font-medium px-[24px] py-[12px] max-[640px]:px-[14px] max-[640px]:py-[10px] bg-bg">
                      TONNAGE
                    </th>
                    <th className="text-left font-mono text-[11px] tracking-[0.12em] text-mut font-medium px-[24px] py-[12px] max-[640px]:px-[14px] max-[640px]:py-[10px] bg-bg">
                      MAKE
                    </th>
                    <th className="text-right font-mono text-[11px] tracking-[0.12em] text-mut font-medium px-[24px] py-[12px] max-[640px]:px-[14px] max-[640px]:py-[10px] bg-bg">
                      QTY
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MACHINE_CAPACITY.map((row) => (
                    <tr key={row.tonnage}>
                      <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line whitespace-nowrap">
                        <i
                          className="inline-block h-[6px] rounded-[3px] bg-gradient-to-r from-navy to-red align-middle mr-[10px] max-[640px]:max-w-[42px] max-[640px]:mr-[8px]"
                          style={{ width: `${row.barWidth}px` }}
                        />
                        {row.tonnage}
                      </td>
                      <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line font-bold text-navy">
                        {row.make}
                      </td>
                      <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line text-right">
                        {row.qty}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line bg-bg font-extrabold text-navy-dd">
                      Total
                    </td>
                    <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line bg-bg font-extrabold text-navy-dd" />
                    <td className="px-[24px] py-[11px] max-[640px]:px-[14px] max-[640px]:py-[10px] border-t border-line bg-bg font-extrabold text-navy-dd text-right">
                      28
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 max-[380px]:grid-cols-1 gap-[16px] max-[640px]:gap-[10px]">
              {OPERATIONS.map((op) => (
                <div
                  data-tilt="9"
                  className={`group shadow-[0_18px_34px_-18px_rgba(15,18,54,0.55)] relative rounded-[16px] max-[640px]:rounded-[14px] overflow-hidden aspect-[1/0.82] max-[640px]:aspect-[1/1.05] after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:from-40% after:to-[rgba(15,18,54,0.88)] rv${
                    op.delayClass ? ` ${op.delayClass}` : ''
                  }`}
                  key={op.title}
                >
                  <img
                    src={op.image}
                    alt={op.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-[0.5s] group-hover:scale-[1.06]"
                  />
                  <div className="absolute left-[16px] bottom-[14px] right-[16px] text-white z-[2]">
                    <b className="text-[16px] max-[640px]:text-[14px] block">{op.title}</b>
                    <small className="text-[12.5px] max-[640px]:text-[11.5px] text-[#D3D6EC]">
                      {op.subtitle}
                    </small>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-[10px] mt-[26px] rv">
              {CAPABILITY_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="bg-bg border border-line px-[14px] py-[8px] max-[640px]:px-[12px] max-[640px]:py-[7px] rounded-full text-[13.5px] max-[640px]:text-[12.5px] font-semibold text-navy"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
