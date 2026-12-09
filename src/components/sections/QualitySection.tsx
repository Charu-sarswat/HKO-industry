import { CERTIFICATIONS, QUALITY_EQUIPMENT, QUALITY_POINTS } from '@/data/siteData';

export function QualitySection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px]" id="quality">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] grid grid-cols-2 max-[1060px]:grid-cols-1 gap-[60px] max-[640px]:gap-[36px] items-start">
        <div className="rv">
          <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
            Quality and certification
          </span>
          <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
            Certified to <em className="not-italic text-red">automotive</em> quality standards.
          </h2>
          <p className="text-ink-2 text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            Our quality management system is registered by Intertek to IATF 16949:2016 and ISO
            9001:2015, for the manufacture of injection moulded plastic parts and sub-assemblies.
          </p>
          <div className="grid gap-[18px] mt-[30px]">
            {CERTIFICATIONS.map((cert) => (
              <div
                className="flex gap-[20px] items-center border border-line rounded-[18px] p-[22px] bg-white shadow-(--shadow-card) relative overflow-hidden max-[640px]:flex-wrap"
                data-tilt="6"
                key={cert.certNo}
              >
                <div className="w-[72px] h-[72px] flex-none rounded-full border-[3px] border-navy grid place-items-center text-center font-extrabold text-[12px] leading-[1.1] text-navy relative after:content-[''] after:absolute after:inset-[4px] after:rounded-full after:border after:border-dashed after:border-red">
                  {cert.sealTop}
                  <br />
                  {cert.sealBottom}
                </div>
                <div>
                  <h3 className="text-[19px] text-navy-dd font-bold">{cert.title}</h3>
                  <p className="text-[13.5px] text-mut mt-[3px]">{cert.subtitle}</p>
                </div>
                <div className="ml-auto text-right font-mono text-[11px] text-mut tracking-[0.06em] max-[640px]:ml-0 max-[640px]:text-left">
                  CERT. NO.
                  <b className="block text-[15px] text-ink tracking-normal font-bold">{cert.certNo}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rv d1">
          <div className="grid grid-cols-2 max-[380px]:grid-cols-1 gap-[16px] max-[640px]:gap-[10px]">
            {QUALITY_EQUIPMENT.map((item) => (
              <div
                key={item.title}
                className="bg-bg rounded-[16px] p-[18px] max-[640px]:px-[10px] max-[640px]:py-[14px] text-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-[110px] max-[640px]:h-[72px] mx-auto mb-[10px] object-contain mix-blend-multiply"
                />
                <b className="text-[14.5px] max-[640px]:text-[12.5px] text-navy-dd">{item.title}</b>
              </div>
            ))}
          </div>
          <div className="mt-[24px] grid gap-[12px]">
            {QUALITY_POINTS.map((point) => (
              <div key={point} className="flex gap-[12px] items-start text-[15px] text-ink-2">
                <svg className="w-[22px] h-[22px] text-red flex-none mt-[1px]">
                  <use href="#i-chk" />
                </svg>
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
