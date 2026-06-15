import { projects } from '../constants'
import { arrow, github } from '../assets/icons'
import { CTA } from '../components'

const Projects = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        My <span className='blue-gradient_text font-semibold drop-shadow'>Projects</span>
      </h1>
      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          A collection of full-stack applications I've built — from fintech dashboards
          and real-time platforms to CRM tools and fitness apps. Each project is open-source
          on GitHub; explore the code, star a repo, or reach out if you'd like to collaborate.
        </p>
      </div>
      <div className='flex flex-wrap my-20 gap-16'>
        {projects.map((project) => (
          <div key={project.name} className='lg:w-[400px] w-full'>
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
              <h4 className='text-2xl font-poppins font-semibold'>{project.name}</h4>
              <div className='mt-3 flex flex-wrap gap-2'>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className='text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600'
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className='mt-4 mb-3 text-slate-500'>{project.description}</p>
              <div className='flex items-center gap-4 font-poppins'>
                <a
                  href={project.githubLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-blue-600 flex items-center gap-2 hover:underline'
                >
                  <img src={github} alt='GitHub' className='w-4 h-4 object-contain' />
                  View on GitHub
                  <img src={arrow} className='w-4 h-4 object-contain' />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <hr className='border-slate-200' />
      <CTA />
    </section>
  )
}

export default Projects
