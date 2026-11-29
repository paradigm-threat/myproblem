"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import type { PublicProblemView } from "@/lib/tickets/slugResolve";
import { TICKET_TRAINING_NOTICE } from "@/lib/contact";
import { routeLabel } from "@/lib/tickets/routeLabels";
import { FixitAdviceSection } from "./FixitAdviceSection";
import { FixitChipNav } from "./FixitChipNav";
import { FixitPhotoGallery } from "./FixitPhotoGallery";
import { FixitShareRow } from "./FixitShareRow";
import { RememberTicket } from "./RememberTicket";
import { TicketStatusCard } from "./TicketStatusCard";

const DEFAULT_ROUTES = [
  "hire-electrician",
  "diy-with-caution",
  "more-evidence-needed",
  "permit-or-ahj",
  "other",
];

export function ProblemTicketView({ problem }: { problem: PublicProblemView }) {
  const routes =
    problem.solutionRoutes?.length ? problem.solutionRoutes : DEFAULT_ROUTES;
  const [focusRoute, setFocusRoute] = useState<string | null>(null);
  const [flashRoute, setFlashRoute] = useState<string | null>(null);

  const adviseOnRoute = useCallback((route: string) => {
    setFocusRoute(route);
    setFlashRoute(route);
    window.setTimeout(() => setFlashRoute(null), 1500);
    document.getElementById("advice")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <article className="ticket-problem">
      <RememberTicket problem={problem} />

      <header className="fixit-hero" id="overview">
        <div className="fixit-hero-inner">
          {problem.hazard ? (
            <div className="fixit-hazard-hero" role="status">
              Hazard: {problem.hazard}. Soft stop — humans advise; AI organizes
              approaches and does not authorize live electrical work.
            </div>
          ) : null}
          <TicketStatusCard problem={problem} />
          {problem.description ? (
            <p className="fixit-subtitle">{problem.description}</p>
          ) : (
            <p className="fixit-subtitle">
              Details are still coming together for this problem.
            </p>
          )}
          <FixitShareRow slug={problem.slug} title={problem.title} />
        </div>
      </header>

      <FixitChipNav />

      <div className="fixit-container">
        <section className="fixit-section" id="overview-story" aria-label="Problem story">
          <div className="fixit-card">
            <h2>Here&apos;s the problem</h2>
            {problem.note ? <p>{problem.note}</p> : null}
            <p className="fixit-notice">{TICKET_TRAINING_NOTICE}</p>
          </div>
        </section>

        <section className="fixit-section" id="photos" aria-label="Photos">
          <h2>Photos</h2>
          <FixitPhotoGallery stills={problem.stills} />
        </section>

        <section
          className="fixit-section"
          id="routes"
          aria-label="Suggested approaches"
        >
          <h2>Possible approaches</h2>
          <p className="fixit-lead">
            Pick a path to discuss. Advice stays human; AI helps organize after
            the fact.
          </p>
          <ul className="fixit-routes">
            {routes.map((r) => (
              <li key={r}>
                <button
                  type="button"
                  className={`fixit-route${flashRoute === r ? " active" : ""}`}
                  data-route={r}
                  onClick={() => adviseOnRoute(r)}
                >
                  <strong>{routeLabel(r)}</strong>
                  <p>Join the discussion focused on this approach.</p>
                  <div className="advise">Advise / join chat →</div>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <FixitAdviceSection
          topic={problem.chatTopic}
          title={problem.title}
          focusRoute={focusRoute}
        />

        <section className="fixit-section" id="safety" aria-label="Safety">
          <div className="fixit-card fixit-safety">
            <h2>Safety</h2>
            {problem.coachLine ? (
              <p>
                <strong>Safety warning:</strong>{" "}
                {problem.coachLine.replace(/^Safety warning:\s*/i, "")}
              </p>
            ) : (
              <p>
                <strong>Safety warning:</strong> Prefer licensed help when
                unsure. This page collects advice for humans — it is not a
                permit or verified work plan.
              </p>
            )}
            <p>
              AI organizes after batch — it does not authorize live work or pick
              a winner. No boosting or contractor promo.
            </p>
            <p className="fixit-notice">
              {TICKET_TRAINING_NOTICE}{" "}
              <Link href="/privacy">Privacy</Link>
              {" · "}
              <Link href="/terms">Terms</Link>
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
