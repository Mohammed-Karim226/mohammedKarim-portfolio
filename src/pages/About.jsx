import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import {skills, experiences} from '../constants';
import { CTA } from '../components';
const About = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, I'm <span className='blue-gradient_text font-semibold drop-shadow' >Mohammed</span>
      </h1>
      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          Experienced Web Developer and Frontend Specialist based in Egypt.
          I build dynamic, responsive applications with React, Next.js, and TypeScript —
          from real-time fintech dashboards and learning platforms to CRM and fitness tools.
        </p>
        <p>
          I'm passionate about clean architecture, polished UX, and shipping products
          that solve real problems. Check out my open-source work on{' '}
          <a
            href='https://github.com/Mohammed-Karim226'
            target='_blank'
            rel='noopener noreferrer'
            className='text-blue-600 font-medium hover:underline'
          >
            GitHub
          </a>.
        </p>
      </div>
      <div className='py-10 flex flex-col' >
        <h3 className='subhead-text' >My Skills</h3>
        <div className='mt-16 flex flex-wrap gap-12' >
          {
          skills.map((skill)=>(
            <div className='block-container w-20 h-20' key={skill.name}>
              <div className='btn-back rounded-xl' />
              <div className='btn-front rounded-xl flex justify-center items-center' key={skill.name} >
                <img
                src={skill.imageUrl}
                alt={skill.imageUrl}
                className='w-1/2 h-1/2 object-contain'
                />
              </div>
            </div>
          ))
          }
        </div>
      </div>

      <div className='py-16'>
        <h3 className='subhead-text' >Work Experience</h3>
        <div className='mt-5 flex flex-col gap-3 text-slate-500'>
          <p>
            From freelance client work to academic projects at FCAI USC, I've grown from
            building JavaScript interfaces to architecting full-stack Next.js applications.
            Each role sharpened my skills in React, TypeScript, and modern web development.
          </p>
        </div>
        <div className='mt-12 flex'>
          {/* time lime */}
            <VerticalTimeline>
              {
                experiences.map((experience) =>(
                  <VerticalTimelineElement key={experience.company_name} date={experience.date}
                  icon={
                    <div className='w-full h-full flex justify-center items-center ' >
                      <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className='w-[60%] h-[60%] object-contain '
                      />
                    </div>
                  }
                  iconStyle={{ background: experience.iconBg }}
                  contentStyle={{
                    borderBottom: "8px",
                    borderStyle: "solid",
                    borderBottomColor: experience.iconBg,
                    boxShadow: "none",
                  }}
                  >
                 <div>
                 <h3 className='text-black text-xl font-poppins font-semibold' >
                   {experience.title}
                   </h3>
                   <p className='text-black-500 font-medium font-base' style={{margin:0}}>{experience.company_name}</p>
                 </div>
                 <ul className='my-5 list-disc ml-5 space-y-2' >
                    {
                      experience.points.map((point, index)=>(
                        <li key={`experience-point-${index}`} className='text-black-500/50 font-normal pl-1 text-sm' >{point}</li>
                      ))
                    }
                 </ul>
                  </VerticalTimelineElement>
                ))
              }
            </VerticalTimeline>
        </div>
      </div>
      <hr className='border-slate-200' />
      <CTA />
    </section>
  )
}

export default About