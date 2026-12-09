import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/kit";
import { Prose } from "@/components/site/blocks";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: pageMeta("Terms of Use", `Terms for using the ${SITE.name} website.`) }),
  component: Terms,
});

// ⚠ Template text — to be reviewed by the client before launch.
function Terms() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Terms of Use" crumbs={[{ label: "Terms of Use" }]} />
      <Prose>
        <p>
          By using this website you agree to these terms. If you do not agree, please do not use the
          website.
        </p>
        <h2>Vehicle information and prices</h2>
        <p>
          Vehicle specifications, features, images and prices are based on information published by
          Ashok Leyland and are for general guidance only. Prices shown are ex-showroom starting
          prices and can change without notice. Images may show optional equipment or body builds.
          Please confirm the final specification, price and availability with our sales team before
          you buy.
        </p>
        <h2>EMI and finance</h2>
        <p>
          EMI figures from the calculator are estimates. The actual loan amount, rate, tenure and
          EMI are decided by the lender.
        </p>
        <h2>Assistant</h2>
        <p>
          The "Ask us anything" assistant answers from the information on this website. Its answers
          are for guidance only and are not a quotation or a commitment.
        </p>
        <h2>Trademarks</h2>
        <p>
          Ashok Leyland, vehicle names and logos are trademarks of Ashok Leyland Limited and are
          used by {SITE.name} as an authorised dealer.
        </p>
        <h2>Links</h2>
        <p>
          This website links to other websites, such as Ashok Leyland and YouTube. We are not
          responsible for their content or policies.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <strong>{SITE.email}</strong>.
        </p>
      </Prose>
    </main>
  );
}
