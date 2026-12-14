import Link from "next/link";
import Image from "next/image";

interface StoryDetailProps {
  name: string;
  image?: string;
  role: string;
  company?: string;
  quote: string;
  paragraphs: string[];
  socialLinks?: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    whatsapp?: string;
    facebook?: string;
  };
}

function isRealUrl(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

export function StoryDetail({
  name,
  image,
  role,
  company,
  quote,
  paragraphs,
  socialLinks,
}: StoryDetailProps) {
  const validSocials = socialLinks
    ? Object.entries(socialLinks).filter(([, value]) => isRealUrl(value))
    : [];

  return (
    <main className="w-full bg-white font-sans text-slate-800">
      <section className="bg-slate-50 py-10 md:py-14 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-12 text-center space-y-2">
          <Link
            href="/activities/youth-welfare-centers/stories"
            className="text-xs font-bold uppercase tracking-wider text-[#0067A5] hover:underline"
          >
            &larr; All Stories of Change
          </Link>
          <h1 className="text-2xl md:text-4xl font-bold text-[#005089] uppercase tracking-wide">
            Stories of Change @ Youth Welfare Centre
          </h1>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-12 py-10 md:py-16">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10 bg-[#005089] p-6 rounded-xl text-white shadow-sm">
            <div className="relative w-36 h-44 sm:w-40 sm:h-48 bg-white/10 rounded-md overflow-hidden shrink-0 flex items-center justify-center">
              {image ? (
                <Image src={image} alt={name} fill sizes="160px" className="object-cover" />
              ) : (
                <span className="text-slate-300 text-xs text-center px-2">[Photo]</span>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-base md:text-lg italic leading-relaxed mb-4">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="mt-auto">
                <p className="font-bold text-sm md:text-base">{name}</p>
                <p className="text-xs md:text-sm text-white/90">
                  {role}
                  {company && ` @ ${company}`}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {paragraphs.map((para, index) => (
              <p key={index} className="text-sm md:text-base text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {validSocials.map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-[#005089] text-white text-xs font-bold uppercase hover:bg-[#003d6b] transition-colors"
                >
                  {network}
                </a>
              ))}
              <Link
                href="/activities/youth-welfare-centers"
                className="text-sm font-semibold text-[#0067A5] hover:underline"
              >
                Explore Youth Welfare Centers &rarr;
              </Link>
            </div>

            <Link
              href="/support-a-cause?cause=future"
              className="inline-block bg-[#FFA500] text-slate-950 font-extrabold text-sm uppercase tracking-wider px-8 py-3 rounded-lg hover:bg-[#e59400] transition-colors"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
