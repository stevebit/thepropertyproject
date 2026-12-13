import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy note for this demo of The Property Project website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Privacy"
        title="Privacy note for this demo"
        lede="This is a short note for the demo. It is not the agency's legal privacy policy."
      />
      <div className="page-body">
        <div className="wrap prose">
          <p>This demo stores nothing. Forms are not emailed yet.</p>
          <p>
            Do not send sensitive information through the forms. When a later release connects email and a
            real privacy policy, that release will say what is kept and why.
          </p>
        </div>
      </div>
    </>
  );
}
