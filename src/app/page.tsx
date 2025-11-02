'use client';

import React, { useState, useEffect } from 'react';
import { Github, Mail, Phone, ExternalLink, ArrowUpRight } from 'lucide-react';

import Dither from '@/components/Dither';

const Portfolio = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    {
      title: 'Hairrec',
      year: '12/2024-4/2025',
      description: `AI-driven mobile app with 7,000+ downloads. Scan your hair via smartphone camera for instant health ratings, personalized care plans, and product recommendations. Tracks progress over time with visual history and daily tips.`,
      highlights: ['7K+ Downloads', 'AI Health Analysis', 'Product Scanning'],
      stack: ['React Native', 'Expo', 'RevenueCat', 'Gemini AI'],
      links: [
        {
          label: 'App Store',
          url: 'https://apps.apple.com/us/app/hairrec/id6741008670',
        },
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.dgurin.mynewapp',
        },
      ],
    },

    {
      title: 'vocaleadsAI',
      year: '5/2025-8/2025',
      description: `B2B SaaS platform deploying autonomous AI voice and SMS agents that qualify leads 24/7. Syncs high-intent prospects directly into CRMs, reducing manual outreach by 80% and tripling response rates.`,
      highlights: ['Voice AI', 'CRM Integration', 'Enterprise SaaS'],
      stack: ['n8n', 'ElevenLabs', 'Custom CRM Integration'],
      links: [{ label: 'Visit Site', url: 'https://vocaleadsai.com' }],
    },
    {
      title: 'Atlas Logos',
      year: '8/2025-10/2025',
      description: `Multi-platform AI analytics suite for content creators. Analyzes thousands of videos at once, providing actionable feedback on hooks, pacing, thumbnails, and engagement trends. Generates personalized growth plans.`,
      highlights: ['Multi-Platform', 'AI Analytics', 'Growth Planning'],
      stack: [
        'Next.js',
        'React Native',
        'Tailwind',
        'Stripe',
        'n8n',
        'Apify',
        'Gemini AI',
      ],
      links: [
        { label: 'Website', url: 'https://atlaslogos.com' },
        {
          label: 'App Store',
          url: 'https://apps.apple.com/us/app/atlas-logos/id6753725809',
        },
      ],
    },
  ];

  const skills = [
    { category: 'Mobile', items: ['React Native', 'Expo', 'NativeWind'] },
    { category: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS'] },
    { category: 'AI/ML', items: ['Gemini AI', 'ElevenLabs', 'OpenAI API'] },
    { category: 'Backend', items: ['n8n', 'Apify', 'Coolify'] },
    { category: 'Payments', items: ['Stripe', 'RevenueCat'] },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 relative">
      {/* ColorBends Background */}
      <div className="fixed inset-0 opacity-60 z-0">
        <Dither
          waveColor={[0.3, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.1}
          colorNum={8}
          waveAmplitude={0.25}
          waveFrequency={5}
          waveSpeed={0.01}
        />
      </div>
      {/* Content wrapper with relative positioning */}
      <div className="relative z-10 pointer-events-none">
        {' '}
        {/* Navigation */}
        <nav className="fixed pointer-events-auto top-4 left-0 right-0 z-50 px-6">
          <div className="max-w-3xl mx-auto bg-neutral-900/80 backdrop-blur-md border border-neutral-800/50 rounded-2xl shadow-lg px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="text-sm font-medium tracking-tight">DG</div>
              <div className="flex gap-8 text-sm">
                <a
                  href="#work"
                  className="text-neutral-400 hover:text-neutral-100 transition-colors"
                >
                  Work
                </a>
                <a
                  href="#about"
                  className="text-neutral-400 hover:text-neutral-100 transition-colors"
                >
                  About
                </a>
                <a
                  href="#contact"
                  className="text-neutral-400 hover:text-neutral-100 transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </nav>
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-6xl mx-auto w-full">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-light tracking-tight">
                  Danila Gurin
                </h1>
                <div className="h-px w-24 bg-neutral-800" />
              </div>

              <div className="max-w-2xl space-y-6">
                <p className="text-xl md:text-2xl text-neutral-400 font-light leading-relaxed">
                  Full-stack developer building AI-powered applications.
                </p>

                <p className="text-lg text-neutral-200 leading-relaxed">
                  Specializing in mobile and web platforms with a focus on
                  practical AI integration. 7K+ downloads across projects,
                  working on products that solve real problems.
                </p>
              </div>

              <div className="flex pointer-events-auto flex-wrap gap-4 pt-8">
                <a
                  href="mailto:danila.gurin2008@gmail.com"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-neutral-100 text-neutral-950 rounded-full text-sm font-medium hover:bg-neutral-200 transition-colors"
                >
                  Get in touch
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <a
                  href="https://github.com/danila-gurin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-800 rounded-full text-sm font-medium hover:border-neutral-700 transition-colors"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* Projects Section */}
        <section
          id="work"
          className="py-32 px-6 bg-linear-to-b from-transprant to-neutral-950"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-20">
              <h2 className="text-4xl md:text-5xl font-light mb-4">Projects</h2>
              <div className="h-px w-16 bg-neutral-800" />
            </div>

            <div className="space-y-24">
              {projects.map((project, index) => (
                <div key={index} className="group">
                  <div className="grid md:grid-cols-12 gap-8 md:gap-12">
                    <div className="md:col-span-4">
                      <div className="sticky top-32">
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-3xl font-light mb-2">
                              {project.title}
                            </h3>
                            <p className="text-sm text-neutral-500">
                              {project.year}
                            </p>
                          </div>
                          <div className="space-y-2">
                            {project.highlights.map((highlight, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2 text-sm text-neutral-400"
                              >
                                <div className="w-1 h-1 rounded-full bg-neutral-600" />
                                {highlight}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-8">
                      <p className="text-lg text-neutral-300 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-neutral-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex pointer-events-auto flex-wrap gap-4 pt-4">
                        {project.links.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
                          >
                            {link.label}
                            <ExternalLink
                              size={14}
                              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {index < projects.length - 1 && (
                    <div className="h-px bg-neutral-900 mt-24" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* About Section */}
        <section id="about" className="py-32 bg-neutral-950 px-6 ">
          <div className="max-w-6xl pointer-events-auto mx-auto">
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <h2 className="text-3xl font-light mb-4">About</h2>
                <div className="h-px w-12 bg-neutral-800" />
              </div>

              <div className="md:col-span-8 space-y-6 text-lg text-neutral-300 leading-relaxed">
                <p>
                  I'm a 17-year-old developer from Ukraine, living in the US
                  since age 7. Started coding at 14, building things that
                  started as curiosity and evolved into products people actually
                  use.
                </p>

                <p>
                  My focus is on AI-powered applications — mobile apps, web
                  platforms, and enterprise tools. I'm interested in practical
                  implementations that solve specific problems rather than tech
                  for its own sake.
                </p>

                <p>
                  Currently looking for collaborators who care about building
                  quality products. I think the right team can accomplish more
                  than individual efforts.
                </p>

                <div className="pt-8">
                  <h3 className="text-xl font-light mb-6 text-neutral-100">
                    Tech Stack
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                      <div key={index}>
                        <h4 className="text-sm font-medium mb-3 text-neutral-400">
                          {skill.category}
                        </h4>
                        <div className="space-y-2">
                          {skill.items.map((item, i) => (
                            <div key={i} className="text-sm text-neutral-500">
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Contact Section */}
        <section id="contact" className="py-32 bg-neutral-950 px-6">
          <div className="max-w-6xl mx-auto ">
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-4">
                  Get in Touch
                </h2>
                <div className="h-px w-16 bg-neutral-800" />
              </div>

              <div className="space-y-6 pointer-events-auto">
                <a
                  href="mailto:danila.gurin2008@gmail.com"
                  className="group block"
                >
                  <div className="flex items-center justify-between py-4 border-b border-neutral-800 hover:border-neutral-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <Mail size={20} className="text-neutral-500" />
                      <span className="text-xl text-neutral-300 group-hover:text-neutral-100 transition-colors">
                        danila.gurin2008@gmail.com
                      </span>
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-neutral-600 group-hover:text-neutral-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </div>
                </a>

                <a href="tel:267-916-8780" className="group block">
                  <div className="flex items-center justify-between py-4 border-b border-neutral-800 hover:border-neutral-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <Phone size={20} className="text-neutral-500" />
                      <span className="text-xl text-neutral-300 group-hover:text-neutral-100 transition-colors">
                        (267) 916-8780
                      </span>
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-neutral-600 group-hover:text-neutral-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </div>
                </a>

                <a
                  href="https://github.com/danila-gurin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="flex items-center justify-between py-4 border-b border-neutral-800 hover:border-neutral-700 transition-colors">
                    <div className="flex items-center gap-4">
                      <Github size={20} className="text-neutral-500" />
                      <span className="text-xl text-neutral-300 group-hover:text-neutral-100 transition-colors">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-neutral-600 group-hover:text-neutral-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="py-12 px-6 border-t border-neutral-900 bg-neutral-950">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
            <p>© 2025 Danila Gurin</p>
          </div>
        </footer>
        <style>
          {`
            html {
              scroll-behavior: smooth;
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default Portfolio;
