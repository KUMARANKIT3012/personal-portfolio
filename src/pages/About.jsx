import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { CTA } from "../components";
import { achievements, skills } from "../constants";
import { useTheme } from "../context/ThemeContext";

import "react-vertical-timeline-component/style.min.css";

const About = () => {
  const { isDark } = useTheme();

  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, I'm{" "}
        <span className='blue-gradient_text font-semibold drop-shadow'>
          Ankit Kumar
        </span>{" "}
        👋
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500 dark:text-slate-300'>
        <p>
          Third-year Computer Science student at Sathyabama Institute of
          Science and Technology, Chennai, with a CGPA of 9.51, ranked 11th
          among 1,700+ students. I'm a full-stack developer working with the
          MERN and PERN stacks, with experience building and deploying projects
          across finance, project management, and collaborative workspaces.
          I've co-authored a research paper presented at an international
          conference, solved 1,000+ DSA problems in C++, and currently serve as
          Technical Team Lead of the Institution of Engineers (India) Student
          Chapter. Previously, as an IEEE WIE Executive Committee Member, I led
          workshops for 150+ students. Currently exploring Low-Level Design,
          Generative AI, and scalable software architecture while seeking
          Software Development Engineer internship opportunities.
        </p>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>My Skills</h3>

        <div className='mt-16 flex flex-wrap gap-12'>
          {skills.map((skill) => (
            <div
              className='block-container w-20 h-20'
              key={skill.name}
              title={skill.name}
            >
              <div className='btn-back rounded-xl' />
              <div className='btn-front rounded-xl flex justify-center items-center'>
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className={`w-1/2 h-1/2 object-contain ${
                    skill.name === "Express" || skill.name === "GitHub"
                      ? "dark:invert"
                      : ""
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='py-10'>
        <h3 className='subhead-text'>Currently Exploring</h3>

        <div className='mt-5 grid md:grid-cols-2 gap-4'>
          <div className='p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 transition-colors'>
            <h4 className='font-semibold dark:text-white'>
              Low-Level Design (LLD)
            </h4>
            <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
              Applying SOLID principles in C++ and moving on to design patterns
              and maintainable, scalable software components.
            </p>
          </div>

          <div className='p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 transition-colors'>
            <h4 className='font-semibold dark:text-white'>
              Generative AI & LLM Integrations
            </h4>
            <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
              Building AI-powered applications using modern LLM APIs and
              exploring agent-based workflows.
            </p>
          </div>

          <div className='p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 transition-colors'>
            <h4 className='font-semibold dark:text-white'>
              Next.js Full-Stack Architecture
            </h4>
            <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
              Exploring advanced patterns for authentication, databases,
              caching, APIs, and deployment.
            </p>
          </div>

          <div className='p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 transition-colors'>
            <h4 className='font-semibold dark:text-white'>
              Competitive Programming
            </h4>
            <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
              Strengthening problem-solving skills through LeetCode and
              Codeforces contests (LeetCode contest rating 1671).
            </p>
          </div>
        </div>
      </div>

      <div className='py-16'>
        <h3 className='subhead-text'>Achievements & Certifications</h3>

        <div className='mt-5 flex flex-col gap-3 text-slate-500 dark:text-slate-300'>
          <p>
            A timeline of my key milestones — leadership, research, awards,
            certifications, and competitive programming achievements.
          </p>
        </div>

        <div className='mt-12 flex'>
          <VerticalTimeline lineColor={isDark ? "#334155" : "#fff"}>
            {achievements.map((item, index) => (
              <VerticalTimelineElement
                key={index}
                date={item.date}
                iconStyle={{
                  background: item.iconBg,
                  border: "1px solid #333",
                }}
                icon={
                  <div className='flex justify-center items-center w-full h-full text-lg'>
                    🏆
                  </div>
                }
                contentStyle={{
                  borderBottom: "2px solid #333",
                  borderStyle: "solid",
                  borderBottomColor: "#444",
                  boxShadow: "none",
                  background: "#111",
                  color: "#f5f5f5",
                }}
                contentArrowStyle={{
                  borderRight: "7px solid #333",
                }}
              >
                <div>
                  <h3 className='text-white text-xl font-semibold'>
                    {item.title}
                  </h3>

                  <p
                    className='text-gray-400 font-medium text-base'
                    style={{ margin: 0 }}
                  >
                    {item.organization}
                  </p>
                </div>

                <ul className='my-5 list-disc ml-5 space-y-2'>
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className='text-gray-400 font-normal pl-1 text-sm'
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-block text-sm text-blue-400 underline'
                  >
                    {item.credentialLabel || "View credential"} ↗
                  </a>
                )}
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <hr className='border-slate-200 dark:border-slate-800' />

      <CTA />
    </section>
  );
};

export default About;