import { motion } from 'motion/react';
import { Ruler, Building2, Lightbulb, PenTool } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Architecture',
    description: 'Comprehensive architectural design from concept to completion',
  },
  {
    icon: PenTool,
    title: 'Interior Design',
    description: 'Thoughtful interior spaces that balance form and function',
  },
  {
    icon: Ruler,
    title: 'Master Planning',
    description: 'Strategic development and urban planning solutions',
  },
  {
    icon: Lightbulb,
    title: 'Consultation',
    description: 'Expert guidance for your architectural vision',
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl tracking-wider mb-6">
            <span className="font-light">SERVICES</span>
          </h2>
          <p className="text-gray-600 max-w-xl font-light tracking-wide">
            Comprehensive architectural solutions tailored to your unique vision
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 border border-gray-200 hover:border-black transition-all duration-300 cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <service.icon size={40} strokeWidth={1} />
              </motion.div>
              
              <h3 className="text-xl tracking-wide mb-3 font-light">{service.title}</h3>
              <p className="text-gray-600 text-sm tracking-wide font-light">
                {service.description}
              </p>

              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '40px' }}
                className="h-[1px] bg-black mt-6"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
