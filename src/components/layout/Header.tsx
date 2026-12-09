import { useEffect, useState } from 'react';
import { IMAGES, NAV_LINKS } from '@/data/siteData';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/94 backdrop-blur-[12px] border-b border-line">
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] flex items-center justify-between h-[80px] max-[640px]:h-[66px] gap-[24px]">
        <a href="#home" className="flex items-center gap-[14px]">
          <img src={IMAGES.logo} alt="HKO Industries" className="h-[38px] max-[640px]:h-[32px] w-auto" />
          <span className="border-l border-line pl-[14px] text-[11.5px] leading-[1.35] text-mut font-semibold tracking-[0.04em] uppercase max-[640px]:hidden">
            HKO Industries
            <br />
            Private Limited
          </span>
        </a>
        <nav
          id="nav"
          aria-label="Primary navigation"
          className={`flex gap-[30px] font-semibold text-[15px] text-ink-2 ${
            menuOpen
              ? 'max-[1060px]:flex max-[1060px]:absolute max-[1060px]:top-[80px] max-[640px]:top-[66px] max-[1060px]:left-0 max-[1060px]:right-0 max-[1060px]:flex-col max-[1060px]:bg-white max-[1060px]:px-[28px] max-[640px]:px-[18px] max-[1060px]:py-[20px] max-[1060px]:border-b max-[1060px]:border-line max-[1060px]:gap-[16px] max-[1060px]:shadow-lg'
              : 'max-[1060px]:hidden'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-red"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="hidden max-[640px]:inline-flex items-center justify-center gap-[10px] px-[20px] py-[13px] mt-[4px] rounded-[10px] font-bold text-[15px] bg-red text-white shadow-[0_12px_26px_-12px_rgba(225,37,27,0.7)]"
          >
            Request a Quote
            <svg className="w-[18px] h-[18px]">
              <use href="#i-ar" />
            </svg>
          </a>
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center gap-[10px] px-[26px] py-[15px] rounded-[10px] font-bold text-[15px] transition-[0.25s] border-2 border-transparent cursor-pointer bg-red text-white shadow-[0_12px_26px_-12px_rgba(225,37,27,0.7)] hover:bg-red-d hover:-translate-y-[2px] max-[640px]:hidden"
        >
          Request a Quote
          <svg className="w-[18px] h-[18px]">
            <use href="#i-ar" />
          </svg>
        </a>
        <button
          className="burger hidden max-[1060px]:block bg-transparent border border-line rounded-[8px] w-[44px] h-[44px] cursor-pointer"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i />
        </button>
      </div>
    </header>
  );
}
