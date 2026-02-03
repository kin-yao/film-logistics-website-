'use client'

import React from "react"

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectType: '',
    equipment: '',
    regions: '',
    timeline: '',
    crewSize: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // In a real app, this would send to a backend
    alert('Thank you for your inquiry. We will respond within 24 hours.')
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      projectType: '',
      equipment: '',
      regions: '',
      timeline: '',
      crewSize: '',
      message: ''
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-20 lg:py-40 relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 left-20 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <p className="text-primary font-semibold mb-4">Get In Touch</p>
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Let's Discuss Your Project
              </h1>
              <p className="text-xl text-foreground/70 mb-8 text-balance">
                Fill out a production or expedition brief. We respond within 24 hours with a tailored approach and timeline.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            {/* Briefing Image */}
            <div className="relative h-80 rounded-lg overflow-hidden border border-border mb-16">
              <Image
                src="/images/production-briefing.jpg"
                alt="Production planning meeting and briefing session"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Phone,
                  title: 'Phone',
                  content: '+254 (0) 712 345 678',
                  subtext: 'Nairobi, Kenya'
                },
                {
                  icon: Mail,
                  title: 'Email',
                  content: 'inquiry@jackandshoko.com',
                  subtext: 'Primary contact'
                },
                {
                  icon: Clock,
                  title: 'Response Time',
                  content: 'Within 24 hours',
                  subtext: 'Business days'
                }
              ].map((item, i) => (
                <div key={i} className="p-8 border border-border rounded-lg hover:border-primary transition-colors group text-center">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto group-hover:bg-primary/30 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="font-serif text-xl text-foreground font-bold mb-1">{item.content}</p>
                  <p className="text-sm text-foreground/70">{item.subtext}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Production Brief Form */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-4">
              Production & Expedition Brief
            </h2>
            <p className="text-background/80 mb-12">
              Help us understand your project. The more detail, the better we can tailor our approach.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="+254..."
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label className="block text-sm font-semibold mb-3">Project Type *</label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background focus:outline-none focus:border-accent"
                >
                  <option value="">Select a project type</option>
                  <option value="documentary">Documentary</option>
                  <option value="feature">Feature Film</option>
                  <option value="commercial">Commercial</option>
                  <option value="broadcast">Broadcast / TV</option>
                  <option value="research">Research Expedition</option>
                  <option value="photography">Photography / Cinematic</option>
                  <option value="community">Community & Impact Travel</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Equipment List */}
              <div>
                <label className="block text-sm font-semibold mb-3">Equipment List (for customs)</label>
                <textarea
                  name="equipment"
                  value={formData.equipment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent h-24"
                  placeholder="e.g., RED Komodo camera, 3 DJI drones, sound equipment, etc."
                />
              </div>

              {/* Regions & Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Regions of Interest *</label>
                  <input
                    type="text"
                    name="regions"
                    value={formData.regions}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="e.g., Kenya, Tanzania, Uganda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Timeline (Approximate)</label>
                  <input
                    type="text"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                    placeholder="e.g., March 2026, 4 weeks"
                  />
                </div>
              </div>

              {/* Crew Size */}
              <div>
                <label className="block text-sm font-semibold mb-3">Crew Size / Group Size</label>
                <input
                  type="text"
                  name="crewSize"
                  value={formData.crewSize}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent"
                  placeholder="e.g., 8 crew + 12 local talent"
                />
              </div>

              {/* Additional Message */}
              <div>
                <label className="block text-sm font-semibold mb-3">Additional Details</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-background/10 border border-background/30 rounded-lg text-background placeholder-background/50 focus:outline-none focus:border-accent h-32"
                  placeholder="Any additional context or questions..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent text-background font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Submit Your Brief
              </button>
            </form>

            <p className="text-background/70 text-sm mt-6 text-center">
              * Required fields. We'll respond within 24 hours during business days.
            </p>
          </div>
        </section>

        {/* What Happens Next */}
        <section className="py-20 lg:py-32 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">
              What Happens Next
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: '01',
                  title: 'Initial Response',
                  desc: 'Within 24 hours, we acknowledge your brief and schedule a call if needed.'
                },
                {
                  num: '02',
                  title: 'Tailored Proposal',
                  desc: 'We prepare a detailed approach, timeline, and cost estimate based on your needs.'
                },
                {
                  num: '03',
                  title: 'Ongoing Partnership',
                  desc: 'Once engaged, you have direct access to our team for coordination and problem-solving.'
                }
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-serif font-bold text-primary mb-4">{item.num}</div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 lg:py-32 bg-foreground text-background">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-serif text-4xl font-bold mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-8">
              {[
                {
                  q: 'How quickly can you respond to urgent requests?',
                  a: 'We aim for 24-hour turnaround on standard briefs. For urgent requests with flexible scope, we can often coordinate within hours.'
                },
                {
                  q: 'Do you work outside Kenya?',
                  a: 'Yes, we have dedicated teams in Tanzania, Uganda, Rwanda, and Ethiopia. We specialize in multi-country operations.'
                },
                {
                  q: 'What if our project scope changes mid-production?',
                  a: 'We adapt. That\'s the nature of field work. Contact us immediately and we\'ll adjust logistics, permits, and resources.'
                },
                {
                  q: 'Can you facilitate expeditions year-round?',
                  a: 'Mostly yes. Seasonal considerations affect wildlife and weather. We advise on optimal timing during your initial brief.'
                },
                {
                  q: 'Do you handle equipment insurance?',
                  a: 'We coordinate and advise on insurance. Clients typically arrange their own coverage, but we can recommend providers.'
                }
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="font-semibold text-lg mb-3">{item.q}</h3>
                  <p className="text-background/80">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
