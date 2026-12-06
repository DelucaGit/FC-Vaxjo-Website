import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { MatchTabs } from "@/components/MatchTabs";
import { PageIntro } from "@/components/PageIntro";
import { getCompletedMatches, getUpcomingMatches } from "@/data/matches";

export const metadata: Metadata = {
  title: "Matcher",
  description:
    "Kommande fotbollsmatcher, spelschema, planer, matchnummer och resultat för FC Växjö.",
  alternates: { canonical: "/matcher" },
};

// Re-render at most once an hour, so matches move to "played" once their kickoff has passed.
export const revalidate = 3600;

export default function MatchesPage() {
  const now = new Date();
  const upcoming = getUpcomingMatches(undefined, now);
  const completed = getCompletedMatches(undefined, now);

  return (
    <>
      <PageIntro kicker="Spelschema · FC Växjö" title="Matcher och resultat">
        Här hittar du FC Växjös kommande matcher med datum, avsparkstid, plan och matchnummer.
        Efter spelad match publiceras slutresultatet under fliken för spelade matcher.
      </PageIntro>

      <section className="bg-stone-50 py-12 sm:py-16">
        <Container>
          <MatchTabs upcoming={upcoming} completed={completed} />
        </Container>
      </section>
    </>
  );
}
