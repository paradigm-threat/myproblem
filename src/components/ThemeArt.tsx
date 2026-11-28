type Props = {
  /** Base path without extension, e.g. `/people` or `/networkers-unify` */
  base: string;
  /** File extension for landscape light asset (default jpg). */
  ext?: "jpg" | "png";
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** Portrait filenames use `${base}-portrait` pattern unless overridden. */
  portraitBase?: string;
  /**
   * When false, skip mobile art-direction to portrait files.
   * Use for dual layouts that show landscape + portrait side by side.
   */
  usePortrait?: boolean;
};

/**
 * Light/dark (+ portrait) art that follows `data-resolved-theme` on <html>.
 * Expects files: `{base}.{ext}`, `{base}-dark.{ext}`, `{base}-portrait.jpg`, `{base}-portrait-dark.jpg`.
 */
export function ThemeArt({
  base,
  ext = "jpg",
  alt,
  width,
  height,
  className = "section-graphic-img",
  portraitBase,
  usePortrait = true,
}: Props) {
  const pBase = portraitBase || `${base}-portrait`;
  const light = `${base}.${ext}`;
  const dark = `${base}-dark.${ext === "png" ? "jpg" : ext}`;
  const lightP = `${pBase}.jpg`;
  const darkP = `${pBase}-dark.jpg`;

  return (
    <div className="theme-art">
      <picture className="theme-art-light">
        {usePortrait ? (
          <source
            media="(max-width: 767px)"
            srcSet={lightP}
            width={768}
            height={1024}
          />
        ) : null}
        <img
          src={light}
          alt={alt}
          width={width}
          height={height}
          className={className}
          decoding="async"
        />
      </picture>
      <picture className="theme-art-dark">
        {usePortrait ? (
          <source
            media="(max-width: 767px)"
            srcSet={darkP}
            width={768}
            height={1024}
          />
        ) : null}
        <img
          src={dark}
          alt={alt}
          width={width}
          height={height}
          className={className}
          decoding="async"
        />
      </picture>
    </div>
  );
}
