import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Online Auditorium Booking System",
      description:
        "A complete digital solution for managing auditorium bookings, schedules, and availability.",
      tech: ["Next.js", "Node.js", "MongoDB"],
      tag: "Web Application",
      image: "/projects/auditorium.png",
    },
    {
      title: "Startup IT Company Website",
      description:
        "A modern, responsive, and SEO-friendly website built for a startup IT company.",
      tech: ["Next.js", "Tailwind CSS"],
      tag: "Website",
      image: "/projects/startup-website.png",
    },
    {
      title: "Task Management Platform",
      description:
        "A productivity-focused platform that helps teams organize tasks and track progress.",
      tech: ["React", "Firebase"],
      tag: "SaaS",
      image: "/projects/task-app.png",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
              Our Work
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
              Projects We’re Proud Of
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              A showcase of our work that reflects our focus on quality,
              usability, and scalable software solutions.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Project Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                    {project.tag}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-sm text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <span className="text-blue-600 font-medium group-hover:underline cursor-pointer">
                      View details →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
