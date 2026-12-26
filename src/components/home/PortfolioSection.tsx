import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    image: "/images/online-store-product-showcase.webp",
    position: "50% 50%",
    tag: "Shopify",
    title: "Beauty with Thai",
    desc: "Complete Shopify store build with custom theme, product setup, and SEO optimization.",
  },
  {
    image: "/images/ecommerce-store-automation-workflow.webp",
    position: "78% 50%",
    tag: "AI Automation",
    title: "Smart Order Processing",
    desc: "AI-powered workflow automation reducing order processing time by 70%.",
  },
  {
    image: "/images/responsive-web-design-layout.webp",
    position: "100% 50%",
    tag: "WordPress",
    title: "Chemora Buildtech",
    desc: "Corporate website with modern design, fast loading, and full SEO implementation.",
  },
];

export default function PortfolioSection() {
  return (
    <section className="section px-4" style={{ background: "var(--page)" }}>
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-[640px] mb-8 md:mb-10">
          <h2 className="home-h2">Projects That Speak for Themselves</h2>
          <p className="home-lead mt-4">
            Real results for real businesses. Explore our latest work across
            industries.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p) => (
            <Link key={p.title} href="/portfolio" className="group box box-link overflow-hidden no-underline">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#071a33]">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  style={{ objectPosition: p.position }}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[15px] font-semibold" style={{ color: "var(--accent-text)" }}>{p.tag}</span>
                <h3 className="font-display text-[21px] font-semibold mt-1 mb-2">{p.title}</h3>
                <p className="box-text text-[15px] leading-relaxed">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
