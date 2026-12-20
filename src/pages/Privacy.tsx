import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { SUPPORT_PHONE_DISPLAY, SUPPORT_PHONE_HREF, SUPPORT_WHATSAPP_HREF } from "@/lib/leads";

const linkClass = "underline text-foreground hover:text-primary transition-colors";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">{title}</h2>
      <div className="space-y-4 font-body text-sm text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export function Privacy() {
  return (
    <Layout>
      <SEO
        title="Privacy Policy"
        description="What information Qubix collects through this website, why we collect it, and who to contact about it."
        path="/privacy"
      />
      <div className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">Privacy</p>
          <h1 className="font-display text-4xl md:text-5xl font-medium mb-6">Privacy Policy</h1>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-14">
            This page explains what information Qubix collects when you use qubixhifi.com, why we collect it,
            and who to contact about it.
          </p>

          <Section title="What we collect">
            <p>
              <span className="text-foreground">Details you give us.</span> When you fill in a form on this site —
              a consultation or callback request, an Experience Center booking, a brand enquiry, or a builder or
              architect enquiry — we receive what you enter: your name, email address, phone or WhatsApp number,
              property type, the interests you select, your preferred date and time, and your message.
            </p>
            <p>
              <span className="text-foreground">How you reached us.</span> With each enquiry we also save the page
              it was sent from and, if you arrived through an advertisement or campaign link, the campaign tags and
              click identifiers in that link (utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid and
              fbclid). When advertising measurement is permitted, these are kept in your browser only for the current visit and attached to your enquiry. We also record the measurement permission and notice version with the enquiry.
            </p>
            <p>
              <span className="text-foreground">How the site is used.</span> We count basic visit statistics for
              every visitor: pages visited, time on page, page speed and errors. This does not identify you. See "Analytics and advertising tools" below for the other measurement tools on this site.
            </p>
          </Section>

          <Section title="Why we collect it">
            <p>We use your details to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>reply to your enquiry and arrange a consultation, callback or Experience Center visit;</li>
              <li>prepare recommendations for your home or project;</li>
              <li>understand which pages and campaigns bring enquiries, so we can improve the site and our advertising.</li>
            </ul>
            <p>We do not sell your details.</p>
          </Section>

          <Section title="Who receives it">
            <p>
              Your enquiry is stored in our website database and passed to the Qubix sales team through our internal
              lead management portal and our team messaging workspace (Zoho Cliq). Your name, contact details and
              enquiry are also added to your visitor profile in Zoho SalesIQ, the live chat service on this site.
            </p>
            <p>
              If you choose to continue a request in WhatsApp, the conversation takes place in WhatsApp, under
              WhatsApp's own terms.
            </p>
          </Section>

          <Section title="Analytics and advertising tools">
            <p>
              <span className="text-foreground">Lovable visitor analytics.</span> This site is hosted on Lovable,
              which provides visitor analytics for us. We count visits without identifying you. Optional click measurement follows your analytics choice and your browser’s Global Privacy Control signal. Lovable collects this data for us.{" "}
              <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Lovable's privacy policy
              </a>{" "}
              explains how it handles it.
            </p>
            <p>
              <span className="text-foreground">Google Analytics.</span> We use Google Analytics to measure visits,
              page views and enquiries, and when a phone or WhatsApp link is clicked. Google receives this
              information and may use cookies on your device to do so. See{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Google's privacy policy
              </a>
              .
            </p>
            <p>
              <span className="text-foreground">Meta Pixel.</span> We use the Meta Pixel to measure the results of
              our advertising on Facebook and Instagram. It tells Meta when a page is viewed, an enquiry is sent, or
              a phone or WhatsApp link is clicked, and may use cookies on your device to do so. See{" "}
              <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Meta's privacy policy
              </a>
              .
            </p>
            <p>
              <span className="text-foreground">Zoho SalesIQ.</span> The live chat on this site is provided by Zoho
              SalesIQ, which loads on every page and receives information about your visit and anything you send in
              the chat. See{" "}
              <a href="https://www.zoho.com/privacy.html" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Zoho's privacy policy
              </a>
              .
            </p>
            <p>
              <span className="text-foreground">Instagram feeds.</span> Some brand pages show an Instagram feed
              delivered by Elfsight. Viewing those pages loads content from Elfsight and Instagram. See{" "}
              <a href="https://elfsight.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Elfsight's privacy policy
              </a>
              .
            </p>
            <p>
              <span className="text-foreground">Hosting.</span> Our hosting provider sets one strictly necessary
              cookie. It makes sure every page you load comes from the same version of the site. It holds no
              information about you and expires within 7 days.
            </p>
          </Section>

          <Section title="Google Ads enquiry measurement">
            <p>When advertising measurement is permitted, we send Google an event after an enquiry has been saved successfully. It identifies the website enquiry conversion, not the name, email, phone or message you entered. Google and Meta receive page and event information to measure advertising results and support advertising optimisation and personalisation. We do not enable enhanced conversion customer matching.</p>
          </Section>
          <Section title="Your choices">
            <p>Visitors from Europe/EEA, the UK, Switzerland and Canada are shown a cookie choice. Where location cannot be established, we also ask. Optional analytics and advertising are separate choices; rejecting either keeps that measurement off. Elsewhere, measurement runs unless you opt out. Your browser’s Global Privacy Control signal disables optional measurement.</p>
            <p>Use Cookie settings in the footer on any page to change or withdraw your permission. Changes apply to new events immediately; previously blocked enquiries are not sent later. The choice is stored on your device, with its time, for up to a year after acceptance or 183 days after refusal. In Canada outside Quebec, Google Consent Mode defaults permit measurement until rejection, but this site also waits for permission before loading its Google or Meta tags.</p>
            <p>You can ask us what details we hold about you, ask us to correct them, or ask us to delete them, using the contact details below. You can also block or clear cookies in your browser settings.</p>
          </Section>

          <Section title="Who to contact">
            <p>For any question or request about your information, contact Qubix:</p>
            <ul className="space-y-2">
              <li>
                Email: <a href="mailto:mail@qubix.in" className={linkClass}>mail@qubix.in</a>
              </li>
              <li>
                Phone:{" "}
                <a href={SUPPORT_PHONE_HREF} className={linkClass}>
                  {SUPPORT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                WhatsApp:{" "}
                <a href={SUPPORT_WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Message us
                </a>
              </li>
              <li>Address: Qubix, No. 15 Museum Road, Opp SBI Gate No. 2, Bangalore 560025</li>
            </ul>
          </Section>
        </div>
      </div>
    </Layout>
  );
}
