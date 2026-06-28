import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DuotoneImage } from "@/components/ui/DuotoneImage";

type Crumb = { label: string; href: string };

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Duotone-graded banner image (placeholder until real photography). */
  image: string;
  grade?: "neutral" | "signature";
  breadcrumb?: Crumb[];
};

/** Reusable inner-page banner hero: full-bleed duotone image + ink overlay for
 *  legibility, breadcrumb, mono eyebrow, H1, optional intro. Dark, so the
 *  transparent→solid header reads correctly. */
export function PageHero({ eyebrow, title, intro, image, grade = "neutral", breadcrumb }: Props) {
  return (
    <section className="relative isolate flex min-h-[52svh] items-end overflow-hidden bg-ink text-paper-primary">
      <div aria-hidden className="absolute inset-0">
        <DuotoneImage src={image} alt="" fill priority grade={grade} className="opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />
        <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_78%_-10%,rgba(229,52,42,0.14),transparent_55%)]" />
      </div>

      <Container className="relative z-10 flex flex-col gap-5 pb-14 pt-36">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-2 text-paper-secondary">
            {breadcrumb.map((c, i) => {
              const last = i === breadcrumb.length - 1;
              return (
                <span key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span className="text-steel-dark" aria-hidden>/</span>}
                  {last ? (
                    <span aria-current="page" className="text-paper-primary">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="transition-colors hover:text-paper-primary">
                      {c.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <span className="label flex items-center gap-2 text-paper-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          {eyebrow}
        </span>

        <h1 className="font-display text-h1 font-semibold tracking-tight">{title}</h1>

        {intro && <p className="max-w-2xl text-body-l text-paper-secondary">{intro}</p>}
      </Container>
    </section>
  );
}
