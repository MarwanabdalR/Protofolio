import { projects } from "@/data";
import { MagicCard } from "./ui/Card";
import { GradualSpacing } from "./ui/GradualSpacing";
import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./ui/MagicButton";

function Projects() {
  return (
    <section id="projects">
      <div className="container my-10 ">
        <GradualSpacing text="Recent Projects" className="pt-14" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10 sm:mt-10">
          {projects.map((project) => (
            <MagicCard key={project.id}>
              <div className="flex flex-col items-center w-full h-full transform hover:shadow-xl transition-shadow duration-500">
                {!project.img ? (
                  <div className="relative w-full h-80 rounded-sm bg-gradient-to-br from-[#04071D] to-[#0C0E23] flex items-center justify-center text-2xl font-bold px-4 text-center">
                    {project.title}
                  </div>
                ) : project.link ? (
                  <Link
                    href={project.link}
                    target="_blank"
                    className="relative w-full h-80 rounded-sm overflow-hidden block cursor-pointer"
                  >
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      priority
                      className="rounded w-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                ) : (
                  <div className="relative w-full h-80 rounded-sm overflow-hidden">
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      priority
                      className="rounded w-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="pt-5">
                  <h2 className="text-lg sm:text-2xl font-bold">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm text-white-100">
                    {project.des}
                  </p>
                  <div className="flex flex-wrap justify-between items-center gap-x-3 gap-y-2 mt-5">
                    <div className="flex -space-x-2 overflow-hidden ps-1 py-2 max-w-full">
                      {project.iconsList?.map((icon, index) => (
                        <div
                          key={index}
                          className="border rounded-full bg-gradient-to-r from-[#04071D] to-[#0C0E23] lg:w-10 lg:h-10 w-8 h-8 shrink-0 flex justify-center items-center"
                        >
                          <Image src={icon} alt={`icon-${index}`} width={40} height={40} className="p-2" />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-4 text-white-100 text-xs sm:text-lg">
                      {project.sourceCode && project.sourceCode !== project.link && (
                        <Link
                          href={project.sourceCode}
                          target="_blank"
                          className="flex items-center justify-center gap-1 hover:text-purple"
                        >
                          {project.sourceCode.includes("github.com")
                            ? "GitHub"
                            : project.sourceCode.includes("chromewebstore.google.com")
                              ? "Chrome Web Store"
                              : "Source"}{" "}
                          <FaLocationArrow />
                        </Link>
                      )}
                      {project.link && (
                        <Link
                          href={project.link}
                          target="_blank"
                          className="flex items-center justify-center gap-1 hover:text-purple"
                        >
                          {project.link.includes("chromewebstore.google.com")
                            ? "Chrome Web Store"
                            : "Link"}{" "}
                          <FaLocationArrow />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </MagicCard>
          ))}
        </div>
        <div className="flex items-center justify-center mt-5">
          <Link href={"https://github.com/MarwanabdalR"} target="_Blank">
            <MagicButton
              title="View All Projects"
              icon={<FaLocationArrow />}
              position="right"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default Projects;
