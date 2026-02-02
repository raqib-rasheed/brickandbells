import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl tracking-wider mb-8">
              <span className="font-light">LET'S</span>
              <br />
              <span className="font-light">CREATE</span>
            </h2>
            <p className="text-gray-400 mb-12 font-light tracking-wide">
              Ready to bring your vision to life? Get in touch with
              our team to discuss your next project.
            </p>

            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4"
              >
                <Mail size={20} strokeWidth={1} />
                <span className="tracking-wide font-light">
                  <a href="mailto:brickandbell369@gmail.com">
                    brickandbell369@gmail.com
                  </a>{' '}
                </span>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4"
              >
                <Phone size={20} strokeWidth={1} />
                <span className="tracking-wide font-light">
                  +91 6238608516
                </span>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center space-x-4"
              >
                <MapPin size={20} strokeWidth={1} />
                <span className="tracking-wide font-light">
                  <a
                    target="_blank"
                    href="https://maps.app.goo.gl/CkBbWTQZ1H3F8wqs8"
                  >
                    Ground Floor, Star Plaza, Oceanus Enclave
                  </a>
                </span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-3 tracking-wide font-light transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-3 tracking-wide font-light transition-colors"
                />
              </div>

              <div>
                <textarea
                  placeholder="Message"
                  rows={6}
                  className="w-full bg-transparent border-b border-gray-600 focus:border-white outline-none py-3 tracking-wide font-light transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="border border-white px-8 py-4 hover:bg-white hover:text-black transition-all duration-300 tracking-widest text-sm uppercase"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 pt-12 border-t border-gray-800 text-center"
        >
          <p className="text-gray-500 text-sm tracking-wider font-light">
            © {new Date().getFullYear()} Brick & Bell Architects. All
            rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
