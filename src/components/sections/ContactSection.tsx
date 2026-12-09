import { useState, type FormEvent } from 'react';
import { COMPANY_INFO, QUOTE_OPTIONS } from '@/data/siteData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requirement, setRequirement] = useState(QUOTE_OPTIONS[0]);
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body =
      `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nEmail: ${email}\nRequirement: ${requirement}\n\n${details}`;
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      `Quote request: ${requirement}`
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      className="py-[104px] max-[640px]:py-[64px] bg-gradient-to-br from-navy-dd to-navy text-white"
      id="contact"
    >
      <div className="max-w-[1240px] mx-auto px-[28px] max-[640px]:px-[18px] grid grid-cols-[1fr_1.05fr] max-[1060px]:grid-cols-1 gap-[60px] max-[640px]:gap-[36px]">
        <div className="rv">
          <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-red inline-flex items-center gap-[10px] before:content-[''] before:w-[22px] before:h-[2px] before:bg-red">
            Get in touch
          </span>
          <h2 className="text-[clamp(30px,3.6vw,46px)] max-[640px]:text-[29px] leading-[1.1] font-extrabold tracking-[-0.025em] mt-[14px] text-white">
            Have a part to mould? Let us quote.
          </h2>
          <p className="text-[#C5C8E0] text-[17px] max-[640px]:text-[15.5px] max-w-[620px] mt-[16px]">
            Share your drawing, material and monthly volume. Our team will get back with feasibility
            and pricing.
          </p>
          <div className="grid gap-[16px] mt-[34px]">
            <div className="flex gap-[16px] items-start">
              <i className="w-[46px] h-[46px] rounded-[12px] bg-white/8 grid place-items-center flex-none">
                <svg className="w-[20px] h-[20px] text-[#ff6b63]">
                  <use href="#i-ph" />
                </svg>
              </i>
              <span>
                <small className="font-mono text-[11px] tracking-[0.14em] text-[#9DA2C8] block">
                  PHONE
                </small>
                <b className="text-[16px] max-[640px]:text-[15px]">{COMPANY_INFO.phone}</b>
              </span>
            </div>
            <div className="flex gap-[16px] items-start">
              <i className="w-[46px] h-[46px] rounded-[12px] bg-white/8 grid place-items-center flex-none">
                <svg className="w-[20px] h-[20px] text-[#ff6b63]">
                  <use href="#i-ml" />
                </svg>
              </i>
              <span className="min-w-0">
                <small className="font-mono text-[11px] tracking-[0.14em] text-[#9DA2C8] block">
                  EMAIL
                </small>
                <b className="text-[16px] max-[640px]:text-[15px] break-all">{COMPANY_INFO.email}</b>
              </span>
            </div>
            <div className="flex gap-[16px] items-start">
              <i className="w-[46px] h-[46px] rounded-[12px] bg-white/8 grid place-items-center flex-none">
                <svg className="w-[20px] h-[20px] text-[#ff6b63]">
                  <use href="#i-pin" />
                </svg>
              </i>
              <span className="min-w-0">
                <small className="font-mono text-[11px] tracking-[0.14em] text-[#9DA2C8] block">
                  WORKS
                </small>
                <b className="text-[16px] max-[640px]:text-[15px] break-words">{COMPANY_INFO.addressFull}</b>
              </span>
            </div>
          </div>
        </div>
        <form
          className="bg-white text-ink rounded-[22px] p-[34px] max-[640px]:p-[24px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] rv d1"
          id="f"
          onSubmit={handleSubmit}
        >
          <h3 className="text-[22px] text-navy-dd font-bold">Request a Quote</h3>
          <p className="text-[14px] text-mut mt-[4px] mb-[22px]">
            Opens your email app with the details filled in.
          </p>
          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-[14px]">
            <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
              Name
              <input
                id="fn"
                required
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white"
              />
            </label>
            <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
              Company
              <input
                id="fc"
                autoComplete="organization"
                placeholder="Company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-[14px]">
            <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
              Phone
              <input
                id="fp"
                type="tel"
                autoComplete="tel"
                placeholder="+91"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white"
              />
            </label>
            <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
              Email
              <input
                id="fe"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white"
              />
            </label>
          </div>
          <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
            Requirement
            <select
              id="fs"
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white"
            >
              {QUOTE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-[12.5px] font-bold text-ink-2 mb-[14px]">
            Details
            <textarea
              id="fm"
              placeholder="Part, material, monthly volume"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="block w-full mt-[6px] border border-line rounded-[10px] px-[14px] py-[12px] font-inherit text-[14.5px] font-normal bg-bg text-ink outline-none transition-[0.2s] focus:border-navy focus:bg-white min-h-[96px] resize-y"
            />
          </label>
          <button
            className="w-full inline-flex items-center justify-center gap-[10px] px-[26px] py-[15px] rounded-[10px] font-bold text-[15px] transition-[0.25s] border-2 border-transparent cursor-pointer bg-red text-white shadow-[0_12px_26px_-12px_rgba(225,37,27,0.7)] hover:bg-red-d hover:-translate-y-[2px]"
            type="submit"
          >
            Send Enquiry
            <svg className="w-[18px] h-[18px]">
              <use href="#i-ar" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
