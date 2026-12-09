import { COMPANY_INFO, IMAGES } from '@/data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dd text-[#B5B9D6] pt-[70px] pb-[28px] text-[14.5px]">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px]">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] max-[1060px]:grid-cols-2 max-[640px]:grid-cols-1 gap-[40px]">
          <div>
            <img
              src={IMAGES.logoFooter}
              alt="HKO Industries logo"
              loading="lazy"
              decoding="async"
              className="h-[34px] mb-[18px]"
            />
            <p>
              HKO Industries Private Limited. Precision plastic injection moulding solutions,
              IATF 16949:2016 and ISO 9001:2015 certified.
            </p>
          </div>
          <div>
            <h2 className="text-white text-[13px] tracking-[0.14em] uppercase mb-[16px] font-bold">
              Company
            </h2>
            <ul>
              <li className="list-none mb-[10px]">
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#quality" className="hover:text-white">
                  Quality
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#infrastructure" className="hover:text-white">
                  Infrastructure
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-white text-[13px] tracking-[0.14em] uppercase mb-[16px] font-bold">
              Products
            </h2>
            <ul>
              <li className="list-none mb-[10px]">
                <a href="#products" className="hover:text-white">
                  Battery Containers
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#products" className="hover:text-white">
                  Lids and Covers
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#products" className="hover:text-white">
                  Vent Plugs and Caps
                </a>
              </li>
              <li className="list-none mb-[10px]">
                <a href="#products" className="hover:text-white">
                  Sub-assemblies
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-white text-[13px] tracking-[0.14em] uppercase mb-[16px] font-bold">
              Contact
            </h2>
            <ul>
              <li className="list-none mb-[10px]">{COMPANY_INFO.phone}</li>
              <li className="list-none mb-[10px]">{COMPANY_INFO.email}</li>
              <li className="list-none mb-[10px]">{COMPANY_INFO.addressFooter}</li>
              <li className="list-none mb-[10px]">GSTIN {COMPANY_INFO.gstin}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-[50px] pt-[24px] flex justify-between text-[13px] flex-wrap gap-[10px]">
          <span>
            © <span id="yr">{currentYear}</span> HKO Industries Private Limited. All rights reserved.
          </span>
          <span>From material to moulding, perfection is never compromised.</span>
        </div>
      </div>
    </footer>
  );
}
