import { motion } from 'motion/react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 1,
    title: 'Contemporary Residence',
    location: 'Los Angeles, CA',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3Njk5ODg2NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    title: 'Minimal Interior',
    location: 'New York, NY',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1571273033940-89c3e9bb18b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwMDQ2NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    title: 'Urban Development',
    location: 'Chicago, IL',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1559354484-587384b2badc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfHx8fDE3NzAwNTY3MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl tracking-wider mb-6">
            <span className="font-light">SELECTED</span>
            <br />
            <span className="font-light">WORKS</span>
          </h2>
          <p className="text-gray-600 max-w-xl font-light tracking-wide">
            A curated collection of our most iconic projects that redefine architectural excellence
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group cursor-pointer"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <motion.div
                  className={`relative overflow-hidden aspect-[4/3] ${
                    index % 2 === 0 ? 'md:order-1' : 'md:order-2'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 0.2 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black"
                  />
                </motion.div>

                <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <motion.div
                    animate={{ x: hoveredProject === project.id ? 10 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-sm tracking-widest text-gray-400 mb-4">
                      {project.year}
                    </div>
                    <h3 className="text-4xl tracking-wide mb-4 font-light">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 tracking-wide">{project.location}</p>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: hoveredProject === project.id ? '100px' : '60px' }}
                      transition={{ duration: 0.3 }}
                      className="h-[1px] bg-black mt-8"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
