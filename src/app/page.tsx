import Image from "next/image";
import Navbar from "@/components/Navbar";
import Particles from "@/components/Particles";
import ScrollReveal from "@/components/ScrollReveal";
import Counter from "@/components/Counter";

const projects = [
  {
    title: "CyberPulse",
    description:
      "Nền tảng tin tức an ninh mạng thời gian thực được hỗ trợ bởi AI, tự động tổng hợp và phân tích nguồn tin bảo mật toàn cầu.",
    tags: ["AI Agents", "Cybersecurity", "Real-time"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    gradient: "from-red-500/10 to-orange-500/10",
    borderColor: "hover:border-red-500/40",
  },
  {
    title: "SentinelSOC",
    description:
      "Hệ thống Security Operations Center toàn diện với backend mạnh mẽ, frontend trực quan và triển khai qua Docker.",
    tags: ["SOC", "Docker", "Full-Stack"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    gradient: "from-blue-500/10 to-cyan-500/10",
    borderColor: "hover:border-blue-500/40",
  },
  {
    title: "Marketing Automation",
    description:
      "Hệ thống tự động hóa marketing tích hợp ERP, sử dụng AI Agent thông minh để tối ưu hóa chiến dịch và phân tích dữ liệu.",
    tags: ["AI Agent", "ERP", "Marketing"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
    gradient: "from-green-500/10 to-emerald-500/10",
    borderColor: "hover:border-green-500/40",
  },
  {
    title: "Xperise Management",
    description:
      "Nền tảng quản lý bán hàng doanh nghiệp với AI Sales Squad, tối ưu quy trình sales từ lead đến close deal.",
    tags: ["Enterprise", "Sales AI", "Management"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0"
        />
      </svg>
    ),
    gradient: "from-purple-500/10 to-pink-500/10",
    borderColor: "hover:border-purple-500/40",
  },
  {
    title: "Personal Finance",
    description:
      "Ứng dụng quản lý tài chính cá nhân hiện đại, giúp theo dõi thu chi, lập ngân sách và phân tích xu hướng tài chính.",
    tags: ["FinTech", "Next.js", "Dashboard"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    gradient: "from-yellow-500/10 to-amber-500/10",
    borderColor: "hover:border-yellow-500/40",
  },
  {
    title: "XFEED",
    description:
      "Nền tảng social feed thế hệ mới với trải nghiệm người dùng mượt mà, tối ưu hiệu suất và khả năng mở rộng.",
    tags: ["Social", "Platform", "Scalable"],
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
        />
      </svg>
    ),
    gradient: "from-indigo-500/10 to-violet-500/10",
    borderColor: "hover:border-indigo-500/40",
  },
];

const services = [
  {
    title: "Web Development",
    description:
      "Xây dựng ứng dụng web hiện đại với Next.js, React, TypeScript và các công nghệ tiên tiến nhất.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
        />
      </svg>
    ),
  },
  {
    title: "AI Solutions",
    description:
      "Phát triển hệ thống AI Agent, chatbot thông minh và tự động hóa quy trình doanh nghiệp.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
  },
  {
    title: "Cybersecurity",
    description:
      "Thiết kế và triển khai giải pháp bảo mật toàn diện — SOC, NIDS, threat detection và incident response.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
  },
  {
    title: "Enterprise Software",
    description:
      "Xây dựng phần mềm doanh nghiệp: ERP, CRM, hệ thống quản lý quy trình và analytics platform.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background layers */}
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-red-600/5 blur-[120px]" />
        <Particles />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
            <span className="glow-dot" />
            <span className="text-sm text-zinc-400 font-mono">
              Available for new projects
            </span>
          </div>

          {/* Main heading */}
          <h1 className="animate-fade-in-up delay-200 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
            We <span className="gradient-text">Code</span>.
            <br />
            We <span className="gradient-text">Build</span>.
            <br />
            We{" "}
            <span className="gradient-text">Deliver</span>.
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up delay-400 max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed">
            Hai chàng trai trẻ đam mê công nghệ, chuyên xây dựng các giải pháp{" "}
            <span className="text-white font-medium">Web</span>,{" "}
            <span className="text-white font-medium">AI</span> và{" "}
            <span className="text-white font-medium">Cybersecurity</span> cho
            doanh nghiệp.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="magnetic-btn px-8 py-4 bg-red-600 text-white font-semibold rounded-full text-base"
            >
              Xem Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-white/15 text-zinc-300 rounded-full font-medium text-base hover:bg-white/5 hover:border-white/25 transition-all"
            >
              Liên hệ ngay
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="animate-fade-in-up delay-800 mt-16 flex flex-col items-center gap-2">
            <span className="text-xs text-zinc-600 uppercase tracking-widest">
              Scroll
            </span>
            <div className="w-5 h-8 rounded-full border border-zinc-700 flex items-start justify-center p-1">
              <div className="w-1 h-2 rounded-full bg-red-500 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="relative py-20 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <Counter end={9} suffix="+" />
                </div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider">
                  Projects
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <Counter end={2} />
                </div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider">
                  Developers
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <Counter end={4} suffix="+" />
                </div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider">
                  Tech Stacks
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <Counter end={100} suffix="%" />
                </div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider">
                  Passion
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="relative py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-red-500 font-mono text-sm uppercase tracking-widest">
                Portfolio
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
                Our <span className="gradient-text-static">Projects</span>
              </h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                Những sản phẩm chúng tôi đã và đang xây dựng, từ nền tảng AI
                đến giải pháp bảo mật doanh nghiệp.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.title} delay={i * 100}>
                <div
                  className={`card-hover shine-effect rounded-2xl bg-gradient-to-br ${project.gradient} p-6 h-full flex flex-col ${project.borderColor}`}
                  style={{ background: "rgba(13,13,13,0.8)" }}
                >
                  <div className="text-red-400 mb-4">{project.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-white/5 text-zinc-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section id="team" className="relative py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-red-600/3 blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-red-500 font-mono text-sm uppercase tracking-widest">
                Who We Are
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
                The <span className="gradient-text-static">Hustlers</span>
              </h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                Hai developer trẻ với niềm đam mê bất tận cho code và công
                nghệ.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Matthew */}
            <ScrollReveal delay={100}>
              <div className="group relative">
                <div className="img-hover relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <Image
                    src="/Matthew.jpg"
                    alt="Matthew - Co-founder"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  {/* Overlay */}
                  <div className="img-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-1">
                        Matthew
                      </h3>
                      <p className="text-red-400 font-mono text-sm mb-3">
                        Co-founder & Developer
                      </p>
                      <p className="text-zinc-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Cybersecurity enthusiast, AI engineer. Đam mê xây dựng
                        các hệ thống bảo mật và ứng dụng AI thông minh.
                      </p>
                    </div>
                  </div>
                  {/* Red accent glow */}
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </ScrollReveal>

            {/* Kit */}
            <ScrollReveal delay={250}>
              <div className="group relative">
                <div className="img-hover relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <Image
                    src="/Kit.jpg"
                    alt="Kit - Co-founder"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  {/* Overlay */}
                  <div className="img-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-1">
                        Kit
                      </h3>
                      <p className="text-red-400 font-mono text-sm mb-3">
                        Co-founder & Developer
                      </p>
                      <p className="text-zinc-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Full-stack developer, creative thinker. Chuyên thiết kế
                        trải nghiệm người dùng và kiến trúc hệ thống.
                      </p>
                    </div>
                  </div>
                  {/* Red accent glow */}
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="relative py-28">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-red-500 font-mono text-sm uppercase tracking-widest">
                What We Do
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5">
                Our <span className="gradient-text-static">Services</span>
              </h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                Từ ý tưởng đến sản phẩm hoàn chỉnh — chúng tôi mang đến giải
                pháp toàn diện.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 100}>
                <div className="card-hover rounded-2xl bg-[#0d0d0d] p-6 text-center h-full flex flex-col items-center">
                  <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 mb-5">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH STACK ===== */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h3 className="text-lg font-semibold text-zinc-500 uppercase tracking-wider">
                Tech Stack
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-zinc-600">
              {[
                "Next.js",
                "React",
                "TypeScript",
                "Python",
                "Node.js",
                "Docker",
                "TailwindCSS",
                "PostgreSQL",
                "AI/ML",
                "FastAPI",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-sm font-mono hover:text-red-400 transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section id="contact" className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/3 to-transparent" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center">
              <span className="text-red-500 font-mono text-sm uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mt-3 mb-6">
                Sẵn sàng{" "}
                <span className="gradient-text-static">bắt đầu</span>?
              </h2>
              <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                Bạn có ý tưởng? Chúng tôi có giải pháp. Hãy liên hệ để biến ý
                tưởng của bạn thành sản phẩm thực tế.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:twoboyshustler@gmail.com"
                  className="magnetic-btn px-8 py-4 bg-red-600 text-white font-semibold rounded-full text-base flex items-center gap-3"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  Email Us
                </a>
                <a
                  href="https://github.com/Matth3wV0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-white/15 text-zinc-300 rounded-full font-medium text-base hover:bg-white/5 hover:border-white/25 transition-all flex items-center gap-3"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>

              {/* Additional contact info */}
              <div className="mt-16 grid sm:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Email</div>
                  <div className="text-zinc-300 font-mono text-sm">
                    twoboyshustler@gmail.com
                  </div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Location</div>
                  <div className="text-zinc-300 font-mono text-sm">
                    Vietnam
                  </div>
                </div>
                <div>
                  <div className="text-zinc-500 text-sm mb-1">Status</div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="glow-dot" />
                    <span className="text-green-400 font-mono text-sm">
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-xs font-bold">
                TB
              </div>
              <span className="text-sm text-zinc-500">
                TwoBoys<span className="text-zinc-400">Hustler</span>
              </span>
            </div>
            <p className="text-xs text-zinc-600 font-mono">
              &copy; {new Date().getFullYear()} TwoBoysHustler. Built with
              passion & code.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/Matth3wV0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 hover:text-red-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="mailto:twoboyshustler@gmail.com"
                className="text-zinc-600 hover:text-red-400 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
