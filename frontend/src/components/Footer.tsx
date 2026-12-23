import Link from "next/link";
import { Logo } from "@/components/Logo";
import { navLinks, site, socialLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101820] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] shrink-0 items-center">
              <Logo on="dark" width={176} eager className="block h-auto w-[176px]" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Software, AI, design and digital marketing for your business.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Menu
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-slate-200 transition-colors hover:text-white md:min-h-[36px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-[44px] items-center text-slate-200 transition-colors hover:text-white md:min-h-[36px]"
                >
                  {site.email}
                </a>
              </li>
              {socialLinks.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-slate-200 transition-colors hover:text-white md:min-h-[36px]"
                  >
                    {social.name}: {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>© 2026 {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
