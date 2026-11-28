import Link from "next/link";

type Props = {
  className?: string;
};

/** Public IRC room + SI panel — intelligence as a free public utility. */
export function VisionStrip({ className }: Props) {
  return (
    <section
      className={className ? `vision-strip ${className}` : "vision-strip"}
      aria-labelledby="vision-strip-heading"
    >
      <div className="site vision-strip-inner">
        <p className="eyebrow">Clevertree</p>
        <h2 id="vision-strip-heading">
          A public IRC room with an SI panel that organizes — never votes.
        </h2>
        <p>
          People talk in the room; batch SI curates topics and findings so the
          map stays fair. Public help and public-channel SI stay free. Private
          services fund privacy, infrastructure, and model usage—not a paywall
          on intelligence itself.
        </p>
        <p>
          <Link href="/#simple-max">How we run</Link>
          {" · "}
          <Link href="/#simple-max">Simple Max</Link>
        </p>
      </div>
    </section>
  );
}
