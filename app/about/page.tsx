'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Palette, Zap, Users, Award, Coffee } from 'lucide-react'
import Image from 'next/image'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const skills = [
    { name: 'Next.js', level: 95, color: 'from-neon-blue to-neon-cyan' },
    { name: 'React', level: 90, color: 'from-neon-cyan to-neon-purple' },
    { name: 'TypeScript', level: 88, color: 'from-neon-purple to-pink-500' },
    { name: 'Tailwind CSS', level: 92, color: 'from-pink-500 to-red-500' },
    { name: 'Framer Motion', level: 85, color: 'from-red-500 to-orange-500' },
    { name: 'Node.js', level: 80, color: 'from-orange-500 to-yellow-500' },
  ]

  const experiences = [
    {
      year: '2024',
      title: 'Senior Full-Stack Developer',
      company: 'Yosua Studio',
      description: 'Leading innovative web development projects with modern technologies.',
      icon: Code
    },
    {
      year: '2023',
      title: 'UI/UX Designer',
      company: 'Creative Agency',
      description: 'Designed user-centered interfaces for various clients and industries.',
      icon: Palette
    },
    {
      year: '2022',
      title: 'Frontend Developer',
      company: 'Tech Startup',
      description: 'Built responsive web applications using React and modern CSS frameworks.',
      icon: Zap
    },
    {
      year: '2021',
      title: 'Junior Developer',
      company: 'Digital Agency',
      description: 'Started my journey in web development with HTML, CSS, and JavaScript.',
      icon: Users
    }
  ]

  const stats = [
    { number: '50+', label: 'Projects Completed', icon: Award },
    { number: '30+', label: 'Happy Clients', icon: Users },
    { number: '3+', label: 'Years Experience', icon: Coffee },
    { number: '100%', label: 'Client Satisfaction', icon: Award }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container-custom section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-80 h-80 mx-auto lg:mx-0">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full blur-xl opacity-30" />
                <div className="relative w-full h-full glass rounded-full overflow-hidden">
                  <Image
                    src="/images/profile.jpg"
                    alt="Yosua Profile"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                  <Code className="w-10 h-10 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h1 className="text-5xl md:text-6xl font-bold">
                Hi, I'm <span className="gradient-text">Yosua</span>
              </h1>
              
              <p className="text-xl text-white/80 leading-relaxed">
                A passionate full-stack developer and UI/UX designer with over 3 years of experience 
                creating beautiful, functional, and user-centered digital experiences.
              </p>
              
              <p className="text-lg text-white/70 leading-relaxed">
                I specialize in modern web technologies like Next.js, React, and TypeScript, 
                combined with a keen eye for design and user experience. My goal is to bridge 
                the gap between design and development, creating seamless digital experiences 
                that users love.
              </p>
              
              <p className="text-lg text-white/70 leading-relaxed">
                In addition to my work in tech, I'm also the founder of TitikNada Records, 
                an independent music label established in 2025 to support emerging artists 
                and celebrate creative expression through sound.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary"
                >
                  View Projects
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="container-custom section-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center glass rounded-2xl p-6 card-hover"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 relative">
        <div className="container-custom section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life.
            </p>
          </motion.div>

          <div className="space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-xl p-6"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <span className="text-neon-blue font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                  <motion.div
                    ref={ref}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 relative">
        <div className="container-custom section-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              A timeline of my professional development and career milestones.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue to-neon-purple" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => {
                const Icon = exp.icon
                return (
                  <motion.div
                    key={exp.year}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="relative flex items-start space-x-8"
                  >
                    {/* Timeline Dot */}
                    <div className="relative z-10 w-16 h-16 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 glass rounded-xl p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
                          <p className="text-neon-blue font-medium">{exp.company}</p>
                        </div>
                        <span className="text-white/60 font-mono text-sm mt-2 md:mt-0">{exp.year}</span>
                      </div>
                      <p className="text-white/70 leading-relaxed">{exp.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5" />
        <div className="relative container-custom section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Let's Work <span className="gradient-text">Together</span>
            </h2>
            
            <p className="text-xl text-white/70">
              I'm always excited to work on new projects and collaborate with amazing people. 
              Let's create something extraordinary together!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Get In Touch
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                View My Work
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About


