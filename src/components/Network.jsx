
import {
  PanelsTopLeft,
  Layers3,
  LayoutGrid,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const supplySolutions = [
  {
    number: "01",
    title: "Toilet Cubicle",
    description:
      "Durable cubicle solutions for modern commercial washrooms.",
    icon: PanelsTopLeft,
    link: "/toilet-cubicle-in-delhi",
  },
  {
    number: "02",
    title: "Restroom Cubicle",
    description:
      "Functional layouts for offices, malls and institutions.",
    icon: Layers3,
    link: "/restroom-cubicle-in-delhi",
  },
  {
    number: "03",
    title: "Toilet Cubicle Partition",
    description:
      "Privacy-focused partition systems built to last.",
    icon: LayoutGrid,
    link: "/toilet-cubicle-partition-in-delhi",
  },
  {
    number: "04",
    title: "Commercial Toilet Cubicle",
    description:
      "Reliable solutions for high-traffic public spaces.",
    icon: Building2,
    link: "/commercial-toilet-cubicle-manufacturer-in-delhi",
  },
];

export default function Network() {
  return (
    <section className="relative overflow-hidden bg-[#f5f7fa] py-12 sm:py-17">

      {/* Background Decoration */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, #dce3ec 1px, transparent 1px),
            linear-gradient(to bottom, #dce3ec 1px, transparent 1px)
          `,
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[3px] w-12 bg-[#e8ad35]" />
            <span className="text-[11px] font-bold uppercase tracking-[4px] text-[#b08324]">
              Supply Network
            </span>
          </div>

          <h2 className=" text-3xl font-bold leading-tight text-[#102a43] sm:text-4xl md:text-[46px]">
            <span className="relative inline-block">
              <span className="absolute inset-x-0 bottom-1 h-[45%] bg-[#f3c45b]" />
              <span className="relative px-1">
                Our Supply
              </span>
            </span>{" "}
            Network
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c6876] sm:text-base">
            We supply high-quality toilet cubicles and toilet
            partitions for commercial projects.
          </p>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {supplySolutions.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.number}
                href={item.link}
                className="group relative flex min-h-[225px] flex-col overflow-hidden rounded-2xl border border-[#d5dce5] bg-white p-5 shadow-[0_4px_18px_rgba(16,42,67,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#e8b13f] hover:shadow-[0_15px_35px_rgba(16,42,67,0.12)]"
              >

                {/* Golden Top Line */}
                <div className="absolute left-0 top-0 h-[4px] w-0 bg-[#e8ad35] transition-all duration-500 group-hover:w-full" />

                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102a43] text-[#f3c45b] transition-all duration-300 group-hover:bg-[#e8ad35] group-hover:text-[#102a43]">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className=" text-3xl font-bold text-[#e9edf2] transition-colors duration-300 group-hover:text-[#f2d99e]">
                    {item.number}
                  </span>

                </div>

                {/* Card Content */}
                <div className="mt-5">

                  <h3 className=" text-[20px] font-bold leading-tight text-[#102a43]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-6 text-[#697583]">
                    {item.description}
                  </p>

                </div>

                {/* Bottom Link */}
                <div className="mt-auto flex items-center gap-2 border-t border-[#e8edf2] pt-4">

                  <span className="text-[10px] font-bold uppercase tracking-[1.4px] text-[#102a43]">
                    Explore Solutions
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="text-[#c28d20] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                  <span className="ml-auto h-[2px] w-8 bg-[#e8ad35] transition-all duration-300 group-hover:w-14" />

                </div>

              </a>
            );
          })}

        </div>
      </div>
    </section>
  );
}
