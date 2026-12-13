import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { office } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "A short summary of The Property Project privacy policy. Effective 25 November 2026.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Privacy"
        title="Privacy policy"
        lede="Effective 25 November 2026. This is a short summary of the agency policy."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>
            This summary follows the agency privacy policy. Read the full policy on the{" "}
            <a href={office.privacyPolicy}>agency website</a>. Forms on this demo are not emailed and are not
            stored.
          </p>
          <h2>1. About this policy</h2>
          <p>
            The Property Project Perth is a Perth real estate agency. It provides residential property
            management, leasing, and sales. The policy explains how the agency collects, holds, uses, and
            discloses personal information, and how you can access it, correct it, or raise a concern. The
            agency handles personal information under the Privacy Act 1988 (Cth) and the Australian Privacy
            Principles where they apply.
          </p>
          <h2>2. Personal information we collect</h2>
          <p>
            What is collected depends on the dealing. It can include enquiry and home-open details, rental
            application and identity documents, tenancy and maintenance records, ownership and sales documents,
            contractor and recruitment records, and website enquiry details such as an IP address. Sensitive
            information is collected with consent, or where the law allows it.
          </p>
          <h2>3. How we collect and use personal information</h2>
          <p>
            Information usually comes from you, when you enquire, attend a home open, apply, make an offer, or
            sign an agreement. It may also come from a representative, a referee, a property manager, or a
            platform the agency uses. The agency uses it to run home opens, assess applications, manage
            tenancies, provide sales and appraisals, and operate the business.
          </p>
          <h2>4. Who we share personal information with</h2>
          <p>
            Relevant details may be shared with owners, tenants, buyers, sellers, trades, strata managers, and
            professional advisers. Day-to-day systems can include PropertyMe, Inspection Express, RESO, and
            REAPIT. Disclosure to government, courts, or law enforcement happens where the law requires or
            allows it. The agency does not sell personal information.
          </p>
          <h2>5. Overseas access and disclosure</h2>
          <p>
            Property management support in the Philippines may access records to help with administration,
            inspections, and maintenance follow-up. Some software providers may store information overseas. The
            agency takes reasonable steps to protect that information.
          </p>
          <h2>6. How we store, protect, and retain personal information</h2>
          <p>
            Records are held in electronic systems and, where needed, on paper. The agency takes reasonable
            steps to protect them and to keep them accurate. Information is kept while it is needed for the
            service, for record-keeping, or for a dispute, then destroyed or de-identified when the law allows.
          </p>
          <h2>7. Marketing, cookies, and website analytics</h2>
          <p>
            Where permitted, the agency may send property updates or newsletters. You can opt out. The website
            may use cookies. You can manage cookies in your browser.
          </p>
          <h2>8. Artificial intelligence and automated decision making</h2>
          <p>
            AI tools may help draft correspondence, summarise information, and organise records. PropertyMe
            ApplySafe may process application details to verify information and request references. The property
            management team reviews the results. The property owner makes the final decision on an application.
          </p>
          <h2>9. Accessing and correcting your information</h2>
          <p>
            You can ask to access or correct personal information. The agency may verify your identity first,
            and it will respond within a reasonable time. If access or a correction is refused, the agency will
            explain why, where it is allowed to do so.
          </p>
          <h2>10. Privacy complaints</h2>
          <p>
            If you believe your information was mishandled, contact the agency and say what outcome you want.
            If you are not satisfied with the response, you can contact the Office of the Australian Information
            Commissioner.
          </p>
          <h2>11. Contact us and policy updates</h2>
          <p>
            The Property Project Perth, attention Director / Licensee. Office: {office.street}. Phone:{" "}
            <a href="tel:+61421483939">0421 483 939</a>. Email:{" "}
            <a href={`mailto:${office.email}`}>{office.email}</a>.
          </p>
          <p>
            <a href={office.privacyPolicy}>Agency privacy policy</a>
          </p>
        </div>
      </div>
    </>
  );
}
