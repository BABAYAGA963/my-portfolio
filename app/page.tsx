import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

      {/* Navbar */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-white/10 bg-black/40 px-8 py-5 backdrop-blur-xl">
        <h1 className="text-xl font-bold tracking-wide">Golf Portfolio</h1>

        <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#about" className="hover:text-white">
            About
          </a>

          <a href="#projects" className="hover:text-white">
            Projects
          </a>

          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        {/* Profile Image */}
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-purple-500 blur-2xl opacity-40"></div>

          <Image
            src="/profile.jpg"
            alt="Profile"
            width={180}
            height={180}
            className="relative rounded-full border-4 border-white/20 object-cover shadow-2xl"
          />
        </div>

        <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
          Phutanet Seansena
        </h1>

        <p className="mt-4 text-2xl text-zinc-400">(Golf)</p>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-500">
          IT Student & Full Stack Developer passionate about modern web
          development, UI/UX design, and creating beautiful digital experiences
          with Next.js.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:scale-105"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-zinc-700 px-7 py-3 transition hover:bg-zinc-900"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
          <h2 className="mb-6 text-4xl font-bold">About Me</h2>

          <p className="text-lg leading-8 text-zinc-400">
            Hello! My name is Golf. I am an IT student interested in Full Stack
            Development, modern frontend technologies, and user interface
            design. I enjoy building responsive websites and creating smooth
            user experiences.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="mb-10 text-center text-4xl font-bold">Skills</h2>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "MySQL",
            "VB.NET",
            "Python",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-zinc-300 transition hover:-translate-y-1 hover:bg-white/10"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="mb-12 text-center text-4xl font-bold">Projects</h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Card */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-2 hover:bg-white/10">
            <div className="mb-5 overflow-hidden rounded-2xl">
              <Image
                src="/project1.jpg"
                alt="Project"
                width={600}
                height={400}
                className="transition duration-500 group-hover:scale-105"
              />
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              Distance Calculator App
            </h3>

            <p className="leading-7 text-zinc-400">
              Application for calculating walking distance from step count using
              Ionic Framework.
            </p>
          </div>

          {/* Card */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-2 hover:bg-white/10">
            <div className="mb-5 overflow-hidden rounded-2xl">
              <Image
                src="/project2.jpg"
                alt="Project"
                width={600}
                height={400}
                className="transition duration-500 group-hover:scale-105"
              />
            </div>

            <h3 className="mb-3 text-2xl font-semibold">
              Insurance Management System
            </h3>

            <p className="leading-7 text-zinc-400">
              System for managing insurance claims, policies, and reports using
              VB.NET and MySQL.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-xl">
          <h2 className="mb-6 text-4xl font-bold">Contact</h2>

          <p className="mb-8 text-zinc-400">
            Feel free to contact me for collaboration, freelance work, or
            exciting projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:your@email.com"
              className="rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:scale-105"
            >
              Email Me
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              className="rounded-full border border-zinc-700 px-7 py-3 transition hover:bg-zinc-900"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
