import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layout, Server, Layers, Cpu, Wrench, Brain } from 'lucide-react';

const SERVICES = [
  {
    icon: Brain,
    title: 'AI Engineering',
    description: 'Applying artificial intelligence to practical software challenges and building thoughtful AI-enabled digital experiences.',
    tags: ['Artificial Intelligence', 'AI Applications', 'Software'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'End-to-end web application development using modern technologies, from concept to deployment with clean, maintainable code.',
    tags: ['React', 'Node.js', 'PHP'],
  },
  {
    icon: Layout,
    title: 'Frontend Development',
    description: 'Pixel-perfect, responsive user interfaces with smooth animations, accessibility, and blazing-fast performance.',
    tags: ['React', 'HTML5', 'CSS3'],
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Robust, scalable server-side applications with secure APIs, database integration, and business logic implementation.',
    tags: ['Node.js', 'PHP', 'MySQL'],
  },
  {
    icon: Layers,
    title: 'Full Stack Development',
    description: 'Complete web solutions covering both frontend and backend. A single point of contact for your entire application.',
    tags: ['React', 'PHP', 'MySQL'],
  },
  {
    icon: Cpu,
    title: 'Embedded Systems',
    description: 'IoT and embedded system development using Arduino and ESP32. Bridging software with hardware for smart solutions.',
    tags: ['Arduino', 'ESP32', 'IoT'],
  },
  {
    icon: Wrench,
    title: 'Website Maintenance',
    description: 'Ongoing support, bug fixes, updates, and performance optimizations to keep your website running at its best.',
    tags: ['Support', 'Updates', 'Optimization'],
  },
];

export default function Services() {
  return (
    <section id="services" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <div className="msg-row msg-row-user"><div className="msg-user" dir="rtl">تقدر تساعدني في إيه؟</div></div>
          <p className="section-eyebrow">What I Do</p>
          <h2>Services I Offer</h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="card service-card"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <div className="icon-badge"><Icon size={25} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
