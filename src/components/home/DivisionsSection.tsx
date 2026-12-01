import Image from "next/image";
import Link from "next/link";

const divisions = [
  {
    id: "motion" as const,
    title: "Divisão Motion Control",
    href: "/produtos?divisao=motion",
    logo: "/logoMotion.png",
    color: "#A3161F",
    topics: ["automação", "movimento", "amortecimento", "vibração", "componentes"],
  },
  {
    id: "fluid" as const,
    title: "Divisão Fluid Control",
    href: "/produtos?divisao=fluid",
    logo: "/logoFluid.png",
    color: "#0B6B3A",
    topics: ["hidráulica", "pneumática", "pressão", "vazão", "fluidos"],
  },
];

export function DivisionsSection() {
  return (
    <section className="bg-navy py-20">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {divisions.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <Link
                href={item.href}
                style={{ backgroundColor: item.color }}
                className="group flex w-full max-w-md items-center justify-center rounded-xl px-8 py-10 shadow-card transition duration-300 hover:brightness-110"
              >
                <Image
                  src={item.logo}
                  alt={item.title}
                  width={420}
                  height={120}
                  className="h-16 w-auto max-w-full object-contain sm:h-20"
                />
              </Link>
              <ul className="mt-5 flex w-full max-w-md flex-wrap justify-center gap-2">
                {item.topics.map((topic) => (
                  <li key={topic}>
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-medium capitalize tracking-wide text-white">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
