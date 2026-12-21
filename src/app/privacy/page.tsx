import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Work by Pranav Jadhav handles minimal technical data, cookies, and contact submissions.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="px-3 py-6 sm:px-6 sm:py-8">
      <div className="editorial-sheet mx-auto max-w-[820px] rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9B482C]">
          Legal
        </p>
        <h1 className="mt-2 font-editorial text-5xl text-[#242420]">
          Privacy Policy
        </h1>
        <div className="prose-editorial mt-8">
          <h2>Minimal Data Collection</h2>
          <p>
            This publication does not run third-party advertising trackers or sell
            personal data. Reading public pages requires no account or login.
          </p>

          <h2>Local Storage &amp; Cookies</h2>
          <p>
            Recent search queries inside the command palette are stored strictly in
            your browser&apos;s <code>localStorage</code> and never leave your
            device. An <code>httpOnly</code> session cookie is set only when the
            site author signs in to the private <code>/admin</code> dashboard.
          </p>

          <h2>Contact Submissions</h2>
          <p>
            Information submitted via the contact form (name, email, and message) is
            used solely to respond to your inquiry.
          </p>

          <h2>Analytics</h2>
          <p>
            If privacy-conscious analytics are enabled in production (for example
            Vercel Analytics), only aggregate, non-personal reading and referral
            metrics are recorded.
          </p>
        </div>
      </div>
    </div>
  );
}
