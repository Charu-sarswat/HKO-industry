import { PRODUCTS } from '@/data/siteData';

export function ProductsSection() {
  return (
    <section className="py-[104px] max-[640px]:py-[64px] bg-bg" id="products">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px]">
        <div className="flex justify-between items-end gap-[30px] flex-wrap mb-[46px] max-[640px]:mb-[28px]">
          <div>
            <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
              What we make
            </span>
            <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px]">
              Plastic injection moulded <em className="not-italic text-red">components</em>
            </h2>
          </div>
          <p className="text-ink-2 text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            Battery containers, lids, vent plugs and internal parts, moulded and assembled to OEM
            drawings, at volume.
          </p>
        </div>
        <div className="grid grid-cols-3 max-[1060px]:grid-cols-2 max-[640px]:grid-cols-2 max-[420px]:grid-cols-1 gap-[22px] max-[640px]:gap-[12px]">
          {PRODUCTS.map((product) => (
            <div
              className={`bg-white rounded-[20px] max-[640px]:rounded-[16px] overflow-visible border border-line transition-[0.3s] flex flex-col hover:shadow-(--shadow-card) rv${
                product.delayClass ? ` ${product.delayClass}` : ''
              }`}
              key={product.code}
            >
              <div
                className="rounded-t-[20px] max-[640px]:rounded-t-[16px] bg-[radial-gradient(ellipse_at_50%_28%,#fff_0%,#EEF0F6_62%,#E1E4EE_100%)] aspect-[4/3] grid place-items-center p-[22px] max-[640px]:p-[12px] border-b border-line p3d"
                data-tilt="12"
              >
                <i className="flr" />
                <img
                  className="obj"
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="px-[24px] pt-[22px] pb-[26px] max-[640px]:px-[12px] max-[640px]:pt-[12px] max-[640px]:pb-[14px]">
                <small className="font-mono text-[11.5px] max-[640px]:text-[9.5px] text-red tracking-[0.12em] max-[640px]:tracking-[0.08em]">
                  {product.code}
                </small>
                <h3 className="text-[19px] max-[640px]:text-[14.5px] max-[640px]:leading-[1.25] mt-[6px] mb-[6px] text-navy-dd font-bold">
                  {product.title}
                </h3>
                <p className="text-[14.5px] max-[640px]:text-[12.5px] max-[640px]:leading-[1.45] text-ink-2">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
