import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PersonPhoto } from "@/components/PersonPhoto";
import { RevealGrid } from "@/components/Reveal";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The people at The Property Project in Leederville.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        kicker="Team"
        title="The people you will meet"
        lede="A small Perth team, based in Leederville."
      />
      <div className="page-body">
        <div className="wrap">
          <RevealGrid className="people" preset="people">
            {team.map((person) => (
              <Link className="person" key={person.slug} href={`/team/${person.slug}`}>
                <div className="portrait">
                  <PersonPhoto name={person.name} src={person.photo} />
                </div>
                <div className="person-body">
                  <h2>{person.name}</h2>
                  <p className="muted">{person.role}</p>
                </div>
              </Link>
            ))}
          </RevealGrid>
        </div>
      </div>
    </>
  );
}
