import { Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Reach Pranav Jadhav regarding engineering collaborations, ML/LLMOps roles, corrections, or technical feedback.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[820px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
        <header className="border-b border-[#E2DED5] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
            Correspondence
          </p>
          <h1 className="mt-2 font-editorial text-5xl text-[#242420]">Contact</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#696960]">
            For engineering discussions, corrections, collaboration ideas, or role
            inquiries, send a note below or email directly.
          </p>
        </header>

        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>
          <div className="space-y-4 md:col-span-5">
            <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#9B482C]">
                Direct Email
              </p>
              <a
                href={`mailto:${SITE_CONFIG.author.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#242420] hover:text-[#9B482C]"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONFIG.author.email}
              </a>
            </div>
            <div className="rounded-2xl border border-[#E2DED5] bg-[#F7F5EF] p-5 text-xs leading-relaxed text-[#696960]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#242420]">
                Profiles
              </p>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <a href={SITE_CONFIG.parentPortfolioUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#9B482C]">
                    Main Portfolio (pranavjadhav.in)
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.author.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#9B482C]">
                    GitHub (@shreecloudai)
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.author.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#9B482C]">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
