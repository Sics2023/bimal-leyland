import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/kit";
import { Prose } from "@/components/site/blocks";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: pageMeta(
      "Privacy Policy",
      `How ${SITE.name} collects, uses and protects your personal information.`,
    ),
  }),
  component: Privacy,
});

// ⚠ Template text — to be reviewed by the client before launch.
function Privacy() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy Policy" }]} />
      <Prose>
        <p>
          This policy explains how {SITE.name} ("we", "us") handles the personal information you
          share with us through this website, on WhatsApp, by phone or at our showroom.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Contact details you give us — name, mobile number, email and city.</li>
          <li>
            Details of your enquiry — the vehicle you're interested in, service booking, finance or
            insurance needs.
          </li>
          <li>
            Basic technical data from your browser, such as pages visited, used to improve the
            website.
          </li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>
            To reply to your enquiry and give you quotes, test drives, service bookings and offers
            you asked for.
          </li>
          <li>To arrange finance or insurance with our partners, only when you ask us to.</li>
          <li>To meet legal and regulatory requirements.</li>
        </ul>
        <h2>Sharing</h2>
        <p>
          We do not sell your information. We share it only with Ashok Leyland and with finance or
          insurance partners when it is needed to serve your request, and with service providers who
          help us run this website, under confidentiality.
        </p>
        <h2>WhatsApp</h2>
        <p>
          Forms on this website open WhatsApp with your message filled in. Messages sent on WhatsApp
          are also subject to WhatsApp's own privacy policy.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us to update or delete your information, or to stop contacting you, at any
          time by writing to <strong>{SITE.email}</strong> or calling <strong>{SITE.phone}</strong>.
        </p>
        <h2>Contact</h2>
        <p>
          {SITE.address.line1}, {SITE.address.line2}, {SITE.address.city}, {SITE.address.state}{" "}
          {SITE.address.pin}.
        </p>
      </Prose>
    </main>
  );
}
