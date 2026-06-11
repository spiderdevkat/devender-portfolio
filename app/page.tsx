export default function Portfolio() {
  const services = [
    {
      title: "ETL & Pipeline Engineering",
      desc: "Production-grade ETL/ELT pipelines on AWS, Spark, Airflow, and dbt.",
    },
    {
      title: "Cloud Data Architecture",
      desc: "Cloud-native analytics stacks for early-stage startups and SaaS products.",
    },
    {
      title: "Distributed Data Collection",
      desc: "Scalable Playwright scraping systems with orchestration and monitoring.",
    },
    {
      title: "Analytics Engineering & dbt",
      desc: "dbt modeling, warehouse optimization, and business-ready analytics layers.",
    },
  ];
  const skills = {
    Cloud: ["AWS", "Terraform", "Glue", "Redshift", "Lambda", "S3"],
    BigData: ["PySpark", "Spark SQL", "Delta Lake", "Databricks"],
    Orchestration: ["Airflow", "Docker", "dbt"],
    Backend: ["Python", "PostgreSQL", "REST APIs"],
    Frontend: ["Next.js", "Recharts", "Tailwind CSS"],
  };

  const experiences = [
    {
      company: "Genpact",
      role: "Data Engineer Analyst",
      duration: "Jan 2025 – Present",
      points: [
        "Built AWS Glue + Redshift ingestion pipelines processing 20–50 GB/day.",
        "Migrated 200+ legacy SQL scripts to Spark SQL on Databricks.",
        "Implemented Medallion Architecture pipelines using Delta Lake.",
        "Provisioned cloud infrastructure using Terraform modules.",
      ],
    },
  ];

  const projects = [
  {
    title: "PropTrack India",
    subtitle: "Real Estate Intelligence Platform",
    desc: "Production-grade data platform scraping multi-source real estate data and transforming it into analytics-ready insights.",
    stack:
      "Python · Playwright · AWS · PostgreSQL · dbt · Airflow · Terraform · Next.js",
    highlights: [
      "Scrapes 180+ listings/day from MagicBricks, 99acres & SquareYards.",
      "Built Bronze → Silver → Gold Medallion data architecture.",
      "Implemented SCD Type 2 tracking for historical price movement.",
      "Deployed live dashboard with automated Airflow orchestration.",
    ],
    github: "https://github.com/spiderdevkat/Real-Estate-Project",
    demo: "https://proptrack-india.vercel.app",
  },

  {
    title: "IPL Analytics",
    subtitle: "Sports Analytics Platform",
    desc: "Interactive cricket analytics platform built using Python and PowerBI to analyze IPL historical datasets, uncover team trends, player performance insights, venue statistics and match-winning patterns.",
    stack:
      "Python · Pandas · NumPy · Plotly · Streamlit · PowerBI",
    highlights: [
      "Analyzed IPL historical datasets spanning multiple seasons.",
      "Built interactive dashboards for teams, venues and player analytics.",
      "Implemented reusable Pandas-based transformation pipelines.",
      "Generated trend-based insights and performance metrics.",
    ],
    github: "https://github.com/spiderdevkat/ipl_analytics",
    demo: "https://github.com/spiderdevkat/ipl_analytics",
  },
];

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_40%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-sm mb-6">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                Building scalable cloud-native data platforms
              </div>

              <p className="uppercase tracking-[0.3em] text-sm text-indigo-400 mb-5">
                Data Engineer · Analytics Engineer · AWS · Databricks
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-8xl font-black leading-[0.95] mb-6 lg:mb-8">
                Devender
                <br />
                Kataria
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mb-8 lg:mb-10">
                I build production-grade data platforms and analytics products using AWS, Spark, Airflow, dbt, Python, PowerBI and modern cloud-native engineering practices.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <a
                  href="https://www.linkedin.com/in/devender-kataria-a2516b1b9/"
                  target="_blank"
                  className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
                >
                  LinkedIn
                </a>

                <a
                  href="https://github.com/spiderdevkat"
                  target="_blank"
                  className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
                >
                  GitHub
                </a>

                <a
                  href="/Devender_Kataria_Resume.pdf"
                  target="_blank"
                  className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
                >
                  Resume
                </a>

                <a
                  href="mailto:devender20025090@gmail.com"
                  className="px-6 py-3 rounded-2xl border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 transition"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-0 right-0 translate-x-10 -translate-y-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="absolute -inset-6 bg-indigo-500/20 blur-3xl rounded-full" />

              <div className="relative bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent" />

                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-8">
                    <img
                      src="/profile.png"
                      alt="Devender Kataria"
                      className="h-24 w-24 rounded-3xl object-cover border border-white/10"
                    />

                    <div>
                      <p className="text-gray-400 text-sm mb-1">Founder Project</p>
                      <h3 className="text-2xl font-black">PropTrack India</h3>
                      <p className="text-indigo-400 text-sm">
                        Data Engineering + Startup Systems
                      </p>
                    </div>
                  </div>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-sm text-gray-400">Current Role</p>
                    <h3 className="text-2xl font-bold">Data Engineer</h3>
                  </div>

                  <div className="h-4 w-4 rounded-full bg-green-400 animate-pulse" />
                </div>

                <div className="space-y-5">
                  <div className="p-5 rounded-2xl bg-black/40 border border-white/10">
                    <p className="text-gray-400 text-sm mb-2">
                      Pipelines Processed
                    </p>
                    <h4 className="text-4xl font-black">50 GB/day</h4>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-black/40 border border-white/10">
                      <p className="text-gray-400 text-sm">SQL Migration</p>
                      <h4 className="text-3xl font-black">200+</h4>
                    </div>

                    <div className="p-5 rounded-2xl bg-black/40 border border-white/10">
                      <p className="text-gray-400 text-sm">Query Speed</p>
                      <h4 className="text-3xl font-black">30%</h4>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600">
                    <p className="text-sm opacity-80 mb-2">
                      Featured Engineering Projects
                    </p>
                    <h4 className="text-2xl font-bold mb-2">
                      PropTrack India
                    </h4>
                    <p className="text-sm opacity-90">
                      Real Estate Data Intelligence Platform
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="mb-16 text-center">
          <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
            Core Expertise
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5 lg:mb-6">
            Engineering Modern Data Platforms
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Focused on scalable ETL systems, analytics engineering, orchestration,
            cloud infrastructure, and production-grade data architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-8 rounded-[2rem] border border-white/10 bg-white/[0.03] hover:-translate-y-2 transition duration-300"
            >
              <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl mb-6">
                ⚡
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>

              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="mb-16">
            <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
              System Design
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5 lg:mb-6">
              PropTrack India Architecture
            </h2>
            <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
              Production-grade real estate intelligence platform with Medallion
              Architecture, orchestration, monitoring, and analytics engineering.
            </p>
          </div>

          <div className="hidden lg:grid lg:grid-cols-7 gap-4 items-center">
            {[
              "Playwright Scraper",
              "S3 Bronze",
              "AWS Glue",
              "S3 Silver",
              "PostgreSQL SCD2",
              "dbt Gold",
              "Next.js Dashboard",
            ].map((step, idx) => (
              <div key={step} className="flex items-center gap-4">
                <div className="flex-1 p-5 rounded-3xl border border-white/10 bg-black/40 text-center min-h-[120px] flex items-center justify-center font-semibold">
                  {step}
                </div>

                {idx !== 6 && (
                  <div className="hidden lg:block text-indigo-400 text-3xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="lg:hidden space-y-4 mt-10">
            {[
              "Playwright Scraper",
              "S3 Bronze",
              "AWS Glue",
              "S3 Silver",
              "PostgreSQL SCD2",
              "dbt Gold",
              "Next.js Dashboard",
            ].map((step, idx) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-full p-5 rounded-3xl border border-white/10 bg-black/40 text-center font-semibold">
                  {step}
                </div>
            
                {idx !== 6 && (
                  <div className="text-indigo-400 text-2xl py-2">
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-12 lg:mt-16">
            {[
              ["180+", "Listings Scraped / Day"],
              ["155+", "Historical SCD2 Records"],
              ["12", "Passing dbt Tests"],
              ["6", "CloudWatch Alerts"],
            ].map(([num, label]) => (
              <div
                key={label}
                className="p-8 rounded-[2rem] border border-white/10 bg-black/40"
              >
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3">{num}</h3>
                <p className="text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
              About
            </p>

            <h2 className="text-4xl font-black mb-6">
              Data Engineering & Analytics Systems
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              I design and build cloud-native data platforms, analytics systems and data products. My experience spans ETL orchestration, Spark optimization, analytics engineering, infrastructure automation, data modeling and scalable AWS-based architectures.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="p-6 rounded-3xl border border-white/10 bg-white/5"
              >
                <h3 className="font-bold text-xl mb-4">{category}</h3>

                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-2 rounded-xl text-sm bg-black/40 border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
            Engineering Principles
          </p>

          <h2 className="text-4xl font-black mb-12">
            Areas Of Specialization
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Data Modeling",
                items: "Star Schema · SCD2 · Medallion",
              },
              {
                title: "Distributed Processing",
                items: "Spark · Delta Lake · Databricks",
              },
              {
                title: "Data Quality",
                items: "dbt Tests · Validation · Monitoring",
              },
              {
                title: "Infrastructure",
                items: "Terraform · AWS · Automation",
              },
              {
                title: "Analytics Engineering",
                items: "PowerBI · Python",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl border border-white/10 bg-black/40"
              >
                <h3 className="text-xl font-bold mb-4">
                  {item.title}
                </h3>
            
                <p className="text-gray-400">
                  {item.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Experience */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="mb-16">
            <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
              Experience
            </p>
            <h2 className="text-4xl font-black">Professional Journey</h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp) => (
              <div
                key={exp.company}
                className="p-8 rounded-[2rem] border border-white/10 bg-black/40"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 gap-3">
                  <div>
                    <h3 className="text-3xl font-bold">{exp.role}</h3>
                    <p className="text-indigo-400 text-lg">{exp.company}</p>
                  </div>

                  <div className="text-gray-400">{exp.duration}</div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {exp.points.map((point) => (
                    <div
                      key={point}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/10"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="mb-16">
          <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
            Featured Engineering Projects
          </p>
          <h2 className="text-4xl font-black">
             Data Platforms & Analytics Products
          </h2>
        </div>

        <div className="space-y-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02]"
            >
              <div className="grid lg:grid-cols-2">
                <div className="p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10">
                  <p className="text-indigo-400 mb-3">{project.subtitle}</p>
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5 lg:mb-6">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed text-lg mb-8">
                    {project.desc}
                  </p>

                  <div className="flex gap-4 flex-wrap">
                    <a
                      href={project.demo}
                      target="_blank"
                      className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
                    >
                      Live Demo
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      className="w-full sm:w-auto text-center px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
                    >
                      GitHub Repo
                    </a>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <h4 className="text-2xl font-bold mb-6">Highlights</h4>

                    <div className="space-y-4">
                      {project.highlights.map((item) => (
                        <div
                          key={item}
                          className="p-5 rounded-2xl bg-black/30 border border-white/10"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                    <p className="text-sm text-gray-400 mb-3">Tech Stack</p>
                    <p className="leading-relaxed">{project.stack}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="mb-16">
            <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
              Certifications
            </p>
            <h2 className="text-4xl font-black">
              Industry Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {[
              "AWS Certified Data Engineer Associate",
              "Databricks Data Engineer Professional",
              "Airflow Fundamentals",
            ].map((cert) => (
              <div
                key={cert}
                className="p-8 rounded-3xl border border-white/10 bg-black/40"
              >
                <div className="text-5xl mb-5">🏆</div>
                <h3 className="text-xl font-bold leading-relaxed">{cert}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 text-center">
        <p className="text-indigo-400 uppercase tracking-[0.3em] text-sm mb-4">
          Contact
        </p>

        <h2 className="text-5xl font-black mb-8">
          Let’s Build Something Scalable
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Passionate about scalable data systems, cloud-native analytics,
          and modern data engineering architecture.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="mailto:devender20025090@gmail.com"
            className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            Connect With Me
          </a>

          <a
            href="https://www.linkedin.com/in/devender-kataria-a2516b1b9/"
            target="_blank"
            className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
