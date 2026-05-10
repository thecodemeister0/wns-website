import React from 'react'
import HeaderNew from '@/components/HeaderNew'
import DetailedServiceCard from '@/components/DetailedServiceCard'
import FeatureCard from '@/components/FeatureCard'
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  Cable,
  Clock3,
  MessageSquareQuote,
  Mail,
  MapPin,
  Network,
  Phone,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wifi,
} from 'lucide-react'

const HomePage = () => {
  return (
    <div className="bg-[#f8f9fc] text-foreground">
      <HeaderNew />
      <section className="section-grid py-24 md:py-36">
        <div className="container">
          <div className="grid items-center justify-items-center gap-16">
            <div className="max-w-5xl text-center">
              <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-4 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
                OWNER-OPERATED LOW-VOLTAGE CONTRACTOR
              </p>
              <h1 className="mt-10 text-5xl leading-[1.04] font-black text-slate-950 md:text-7xl">
                Professional
                <br />
                <span className="text-[#ffb20e]">Low-Voltage</span>
                <br />
                &amp; IT Solutions
              </h1>
              <div className="mx-auto my-10 h-1 w-24 bg-[#ffb20e]" />
              <p className="mx-auto max-w-3xl text-2xl leading-relaxed text-slate-600">
                Structured cabling, security camera systems, and business networking installed
                cleanly and correctly for offices, retail spaces, and light commercial properties in
                Mid-Missouri. Serving Jefferson City, Columbia, and the Lake of the Ozarks corridor
                — Miller, Cole, Boone, Camden, and Morgan Counties.
              </p>
              <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#ffaf0a] px-8 py-4 text-lg font-bold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(255,175,10,0.25)]"
                >
                  Our Services <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#contact"
                  className="rounded-sm border border-[#d8ddea] px-8 py-4 text-lg font-bold text-slate-800 transition-colors hover:border-[#b9c2da] hover:bg-white"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-grid py-24 md:py-28">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 rounded-sm border border-[#dbe1f0] bg-white p-10 shadow-[0_14px_45px_rgba(16,24,40,0.06)] md:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
                WHO WE ARE
              </p>
              <h2 className="mt-7 text-5xl leading-tight font-black text-slate-950 md:text-6xl">
                Smart Technology.
                <br />
                Clean Installs.
                <br />
                Built to Last.
              </h2>
              <p className="mt-8 max-w-3xl text-2xl leading-relaxed text-slate-600">
                WNS is built on real field experience, not sales language. You work directly with
                the person running the project, so communication is clearer and installs stay clean,
                on-spec, and practical for your space.
              </p>
              <div className="mt-10 flex flex-wrap gap-6">
                {['Licensed Professionals', 'Insured & Bonded', 'Experienced Team'].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-lg font-semibold text-slate-700"
                  >
                    <BadgeCheck className="h-5 w-5 text-[#ffaf0a]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-sm border border-[#dbe1f0] bg-[#f8f9fc] p-8">
                <h3 className="text-3xl font-black text-slate-900">Have Any Questions?</h3>
                <p className="mt-4 text-lg text-slate-600">
                  Talk with our team about your current setup and what it would take to improve
                  reliability, security, and performance.
                </p>
                <div className="mt-7 space-y-4">
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#ffaf0a] px-6 py-4 text-lg font-bold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(255,175,10,0.24)]"
                  >
                    Get a Free Quote <ArrowRight className="h-5 w-5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#dbe1f0] bg-white px-6 py-4 text-lg font-bold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <Phone className="h-5 w-5 text-[#ffaf0a]" />
                    {/* TODO: Replace with real business phone number before go-live */}
                    TODO: Add phone number
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-grid py-24 md:py-32">
        <div className="container text-center">
          <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
            WHAT WE OFFER
          </p>
          <h2 className="mt-7 text-5xl font-black text-slate-950 md:text-6xl">Our Core Services</h2>
          <div className="mx-auto mt-6 h-1 w-28 bg-[#ffb20e]" />
          <p className="mx-auto mt-8 max-w-4xl text-2xl leading-relaxed text-slate-600">
            Practical low-voltage services for businesses that need dependable networking,
            surveillance, and communication systems without the enterprise fluff.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
            <DetailedServiceCard
              icon={<Cable className="h-7 w-7" />}
              title="Low-Voltage Systems"
              description="Professional installation and maintenance of structured cabling, security systems, and access control."
              features={['Structured Cabling', 'Security Systems', 'Access Control']}
            />
            <DetailedServiceCard
              icon={<Network className="h-7 w-7" />}
              title="Network Infrastructure"
              description="Design, deployment, and management of robust network solutions for seamless connectivity."
              features={['Network Design & Setup', 'WiFi Solutions', 'Network Security']}
            />
            <DetailedServiceCard
              icon={<Wifi className="h-7 w-7" />}
              title="Voice & Data"
              description="Modern VoIP systems and unified communications for efficient business operations."
              features={['VoIP Phone Systems', 'Unified Communications', 'Data Solutions']}
            />
            <DetailedServiceCard
              icon={<BrainCircuit className="h-7 w-7" />}
              title="Security & Surveillance"
              description="Camera system planning and installation designed for visibility, accountability, and peace of mind."
              features={['IP Camera Systems', 'NVR Setup', 'Remote Monitoring']}
            />
          </div>
        </div>
      </section>

      <section className="section-grid py-24 md:py-30">
        <div className="container text-center">
          <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
            WHY CHOOSE US
          </p>
          <h2 className="mt-6 text-5xl font-black text-slate-950 md:text-6xl">
            Built for Performance, Security, and Scale
          </h2>
          <p className="mx-auto mt-8 max-w-4xl text-2xl text-slate-600">
            We deliver clean low-voltage installations backed by planning, execution quality, and
            long-term support.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {[
              [
                'High-Speed Connectivity',
                'Robust data and fiber-ready infrastructure designed for growth.',
                <Wifi key="w" className="h-7 w-7" />,
              ],
              [
                'Advanced Access Control',
                'Secure and flexible access systems for teams, facilities, and assets.',
                <Shield key="s" className="h-7 w-7" />,
              ],
              [
                'Smart Surveillance',
                'Modern camera and monitoring solutions that improve visibility and response.',
                <ShieldCheck key="sc" className="h-7 w-7" />,
              ],
              [
                'Future-Ready Systems',
                'Deployments structured to adapt with your business and new technologies.',
                <Sparkles key="sp" className="h-7 w-7" />,
              ],
            ].map(([title, description, icon]) => (
              <div
                key={title as string}
                className="rounded-sm border border-[#e4e8f3] bg-white p-8 text-left shadow-[0_10px_26px_rgba(16,24,40,0.05)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
                  {icon as React.ReactNode}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-lg text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-grid py-24 md:py-32">
        <div className="container text-center">
          <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
            WHY CHOOSE WNS
          </p>
          <h2 className="mt-6 text-5xl font-black text-slate-950 md:text-6xl">
            Excellence in Every Connection
          </h2>
          <div className="mx-auto mt-6 h-1 w-28 bg-[#ffb20e]" />
          <p className="mx-auto mt-8 max-w-4xl text-2xl text-slate-600">
            Clear communication, clean workmanship, and systems designed to stay reliable once the
            install is complete.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
            <FeatureCard
              icon={<Trophy className="h-8 w-8" />}
              title="Certified Excellence"
              description="CompTIA A+ certified and licensed in Missouri, with hands-on low-voltage field experience."
            />
            <FeatureCard
              icon={<Clock3 className="h-8 w-8" />}
              title="Clean Install Standards"
              description="Neat rack work, labeled drops, and organized runs that make future maintenance easier."
            />
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8" />}
              title="Trusted Partner"
              description="Owner-operator model: the owner does the work on-site, not a rotating subcontractor."
            />
          </div>
        </div>
      </section>

      {/*
      <section className="section-grid py-24 md:py-30">
        <div className="container">
          <div className="text-center">
            <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-6 text-5xl font-black text-slate-950 md:text-6xl">
              Answers to Common Questions
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5">
            {[
              [
                'What low-voltage services do you provide?',
                'We provide structured cabling, network infrastructure, voice and data systems, security integration, and AI-enabled business solutions tailored to your environment.',
              ],
              [
                'Do you work with both small and large businesses?',
                'Yes. We support everything from smaller offices to larger facilities with phased rollouts and scalable system design.',
              ],
              [
                'Can your systems scale as our business grows?',
                'Absolutely. We design with growth in mind so your network and security investments continue to support future expansion.',
              ],
              [
                'How do you approach reliability and uptime?',
                'We focus on structured implementation, resilient architecture, and responsive support to reduce downtime and operational risk.',
              ],
            ].map(([question, answer]) => (
              <details
                key={question as string}
                className="group rounded-sm border border-[#e4e8f3] bg-white p-6 shadow-[0_8px_22px_rgba(16,24,40,0.04)]"
              >
                <summary className="cursor-pointer list-none text-2xl font-bold text-slate-900">
                  {question}
                </summary>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-grid py-24 md:py-30">
        <div className="container text-center">
          <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
            HOW WE WORK
          </p>
          <h2 className="mt-6 text-5xl font-black text-slate-950 md:text-6xl">Simple Process, No Guesswork</h2>
          <p className="mx-auto mt-8 max-w-4xl text-2xl text-slate-600">
            Every project follows a clear workflow so scope, budget, and installation quality stay
            aligned from kickoff to final handoff.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              [
                '1) On-site walk-through',
                'We document your current setup, trouble spots, and exact goals before proposing anything.',
                'Discovery',
              ],
              [
                '2) Scope and plan',
                'You get a practical plan with recommended materials, layout approach, and clear next steps.',
                'Planning',
              ],
              [
                '3) Install and handoff',
                'Clean installation, testing, and a walkthrough so your team knows what was done and why.',
                'Execution',
              ],
            ].map(([quote, name, role]) => (
              <div
                key={name as string}
                className="rounded-sm border border-[#e4e8f3] bg-white p-8 text-left shadow-[0_10px_28px_rgba(16,24,40,0.06)]"
              >
                <MessageSquareQuote className="h-9 w-9 text-[#ffaf0a]" />
                <p className="mt-5 text-xl leading-relaxed text-slate-700">{quote}</p>
                <p className="mt-6 text-lg font-bold text-slate-900">{name}</p>
                <p className="text-slate-500">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-grid py-24 md:py-30">
        <div className="container">
          <div className="flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
            <div>
              <p className="inline-flex border border-[#614013] bg-[#271b0b]/80 px-5 py-2 text-sm font-semibold tracking-wide text-[#ffb20e]">
                LATEST INSIGHTS
              </p>
              <h2 className="mt-6 text-5xl font-black text-slate-950 md:text-6xl">
                Read Our Latest Articles
              </h2>
            </div>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 text-lg font-bold text-slate-800 hover:text-[#ff9f00]"
            >
              View All Posts <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              [
                'The Importance of Structured Cabling in Modern Businesses',
                'Build network reliability with cleaner topology and better lifecycle planning.',
              ],
              [
                'Why Professional Security System Installation Matters',
                'Reduce blind spots and improve incident response with intentional deployment.',
              ],
              [
                'How Access Control Improves Facility Security',
                'Strengthen entry management while improving operational visibility.',
              ],
            ].map(([title, excerpt]) => (
              <article
                key={title as string}
                className="rounded-sm border border-[#e4e8f3] bg-white p-8 shadow-[0_10px_26px_rgba(16,24,40,0.05)]"
              >
                <div className="mb-6 h-44 rounded-sm bg-[linear-gradient(135deg,#dfe5f5_0%,#f7f9ff_100%)]" />
                <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-lg text-slate-600">{excerpt}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 font-bold text-[#ff9f00]">
                  Continue Reading <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      */}

      <section id="contact" className="section-grid py-24 md:py-32">
        <div className="container border border-[#dbe1f0] bg-[linear-gradient(145deg,#ffffff_0%,#f6f8fe_100%)] px-0 shadow-[0_14px_45px_rgba(16,24,40,0.07)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-[#dbe1f0] p-10 md:p-14 lg:col-span-6 lg:border-r lg:border-b-0">
              <h2 className="text-5xl leading-tight font-black text-slate-950 md:text-6xl">
                Ready to Elevate Your
                <br />
                <span className="text-[#ffb20e]">Infrastructure?</span>
              </h2>
              <div className="mt-6 h-1 w-28 bg-[#ffb20e]" />
              <p className="mt-9 max-w-2xl text-2xl leading-relaxed text-slate-600">
                Contact WNS today for a free consultation and discover how we can transform your
                business with reliable, high-performance IT solutions.
              </p>

              <div className="mt-12 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-slate-500">
                      CALL US ANYTIME
                    </p>
                    {/* TODO: Replace with real business phone number before go-live */}
                    <p className="text-xl font-bold text-slate-900">956-495-2908</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#ffaf0a] text-black">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-slate-500">
                      EMAIL OUR TEAM
                    </p>
                    {/* TODO: Replace with real business email before go-live */}
                    <p className="text-xl font-bold text-slate-900">
                      hello@woodallnetworksolutions.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 md:p-14 lg:col-span-6">
              <div className="mx-auto max-w-2xl rounded-sm border border-[#dbe1f0] bg-white p-9 md:p-10">
                <h3 className="text-5xl font-black text-slate-950">Request a Quote</h3>
                <form className="mt-9 space-y-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-bold tracking-wide text-slate-600"
                    >
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      placeholder="John Doe"
                      className="w-full border border-[#dbe1f0] bg-[#f8f9fc] px-4 py-3 text-lg text-slate-900 placeholder:text-slate-500 focus:border-[#ffaf0a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emailAddress"
                      className="mb-2 block text-sm font-bold tracking-wide text-slate-600"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      id="emailAddress"
                      placeholder="john@company.com"
                      className="w-full border border-[#dbe1f0] bg-[#f8f9fc] px-4 py-3 text-lg text-slate-900 placeholder:text-slate-500 focus:border-[#ffaf0a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="serviceInterested"
                      className="mb-2 block text-sm font-bold tracking-wide text-slate-600"
                    >
                      SERVICE INTERESTED IN
                    </label>
                    <select
                      id="serviceInterested"
                      className="w-full border border-[#dbe1f0] bg-[#f8f9fc] px-4 py-3 text-lg text-slate-900 focus:border-[#ffaf0a] focus:outline-none"
                    >
                      <option>Select a service...</option>
                      <option>Low-Voltage Systems</option>
                      <option>Network Infrastructure</option>
                      <option>Voice & Data</option>
                      <option>Security & Surveillance</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="mb-2 block text-sm font-bold tracking-wide text-slate-600"
                    >
                      PROJECT DETAILS
                    </label>
                    <textarea
                      id="projectDetails"
                      rows={4}
                      placeholder="Tell us about your project needs..."
                      className="w-full border border-[#dbe1f0] bg-[#f8f9fc] px-4 py-3 text-lg text-slate-900 placeholder:text-slate-500 focus:border-[#ffaf0a] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#ffaf0a] px-6 py-4 text-xl font-bold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(255,175,10,0.25)]"
                  >
                    Send Message <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="section-grid border-t border-[#dbe1f0] py-16">
        <div className="container grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#ffaf0a]">
                <img src="/favicon.svg" alt="WNS logo" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-black text-[#ffb20e]">WNS</p>
                <p className="text-sm text-slate-600">Woodall Network Solutions</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-slate-600">
              Professional IT infrastructure solutions for modern businesses demanding excellence.
            </p>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-slate-900">Services</h4>
            <ul className="mt-4 space-y-2 text-lg text-slate-700">
              <li>Low-Voltage Systems</li>
              <li>Network Infrastructure</li>
              <li>Voice & Data</li>
              <li>Security & Surveillance</li>
            </ul>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-slate-900">Company</h4>
            <ul className="mt-4 space-y-2 text-lg text-slate-700">
              <li>About Us</li>
              <li>Our Team</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-3xl font-bold text-slate-900">Get In Touch</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-slate-900"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 12V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Call Us
                  </p>
                  <a
                    href="tel:9564952908"
                    className="text-lg font-bold text-slate-900 hover:text-amber-500"
                  >
                    (956) 495-2908
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-slate-900"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Email Us
                  </p>
                  <a
                    href="mailto:hello@woodallnetworksolutions.com"
                    className="text-sm font-bold text-slate-900 hover:text-amber-500"
                  >
                    hello@woodallnetworksolutions.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mt-12 flex flex-col gap-4 border-t border-[#dbe1f0] pt-6 text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Woodall Network Solutions. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms of Service
            </a>
            <a href="#" className="hover:text-slate-300">
              Sitemap
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
