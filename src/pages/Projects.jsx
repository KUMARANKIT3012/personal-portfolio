import { Link } from "react-router-dom";

import { CTA } from "../components";
import { projects } from "../constants";
import { arrow } from "../assets/icons";

const Projects = () => {
return ( <section className='max-container'> <h1 className='head-text'>
My{" "} <span className='blue-gradient_text drop-shadow font-semibold'>
Projects </span> </h1>

  <p className='text-slate-500 dark:text-slate-300 mt-2 leading-relaxed'>
    Here are some of the projects I've built — production-grade full-stack
    applications spanning finance, project management, and collaborative
    tools. Most are open-source, so feel free to explore the codebase or
    check out the live demos.
  </p>

  <div className='flex flex-wrap my-20 gap-16'>
    {projects.map((project) => (
      <div className='lg:w-[400px] w-full' key={project.name}>
        <div className='block-container w-12 h-12'>
          <div className={`btn-back rounded-xl ${project.theme}`} />
          <div className='btn-front rounded-xl flex justify-center items-center'>
            <img
              src={project.iconUrl}
              alt={project.name}
              className='w-1/2 h-1/2 object-contain'
            />
          </div>
        </div>

        <div className='mt-5 flex flex-col'>
          <h4 className='text-2xl font-poppins font-semibold dark:text-white'>
            {project.name}
          </h4>

          <p className='mt-2 text-slate-500 dark:text-slate-400'>
            {project.description}
          </p>

          <div className='flex flex-wrap gap-2 mt-4'>
            {project.techStack?.map((tech) => (
              <span
                key={tech}
                className='px-3 py-1 text-sm font-medium rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-colors'
              >
                {tech}
              </span>
            ))}
          </div>

          <div className='mt-5 flex items-center gap-6 font-poppins'>
            <Link
              to={project.liveLink}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-1 font-semibold text-blue-600 dark:text-sky-400'
            >
              Live Demo
              <img
                src={arrow}
                alt='arrow'
                className='w-4 h-4 object-contain'
              />
            </Link>

            <Link
              to={project.link}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300'
            >
              GitHub
              <img
                src={arrow}
                alt='arrow'
                className='w-4 h-4 object-contain'
              />
            </Link>

            {project.paperLink && (
              <Link
                to={project.paperLink}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-1 font-semibold text-purple-600 dark:text-purple-400'
              >
                Research Paper
                <img
                  src={arrow}
                  alt='arrow'
                  className='w-4 h-4 object-contain'
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>

  <hr className='border-slate-200 dark:border-slate-800' />

  <CTA />
</section>

);
};

export default Projects;
