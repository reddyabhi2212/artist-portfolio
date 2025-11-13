"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Github } from "lucide-react"

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "reddyabhi2212@gmail.com",
      href: "mailto:reddyabhi2212@gmail.com",
      color: "text-blue-400",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/reddyabhi2212",
      href: "https://github.com/reddyabhi2212",
      color: "text-purple-400",
    },
  ]

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-900 py-20">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="mb-4 text-4xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Get in Touch
          </h2>
          <p className="mb-12 text-gray-400 text-lg">
            Interested in collaborating or discussing opportunities? Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {contactInfo.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 cursor-pointer h-full">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-slate-900/50 ${contact.color}`}>
                      <contact.icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-400 mb-1">{contact.label}</p>
                      <p className="text-white font-medium break-all">{contact.value}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {Array.from({ length: 50 }).map((_, i) => (
            <line key={i} x1={i * 2} y1="0" x2={i * 2} y2="100" stroke="rgb(139, 92, 246)" strokeWidth="0.1" />
          ))}
        </svg>
      </div>
    </section>
  )
}
