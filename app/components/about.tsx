"use client"

import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, Award } from "lucide-react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const education = [
    {
      school: "SUNY Polytechnic Institute",
      location: "Utica, NY",
      degree: "Master of Science in Computer Science",
      period: "Jan 2023 – Dec 2024",
    },
    {
      school: "Nalla Malla Reddy Engineering College",
      location: "Hyderabad, India",
      degree: "Bachelor of Technology in Computer Science",
      period: "Aug 2018 – Apr 2022",
    },
  ]

  const experiences = [
    {
      title: "Graduate Back-End Developer",
      company: "SUNY Polytechnic Institute",
      period: "Aug 2023 – Jan 2024",
      techStack: "JavaScript, Node.js, Angular, HTML, CSS, MySQL, Git",
      achievements: [
        "Developed and maintained university web applications using JavaScript, Node.js, and Angular, enhancing responsiveness and user experience for research portals.",
        "Collaborated with cross-functional teams and designers to deliver user-centric web solutions aligned with academic and departmental requirements.",
        "Troubleshot and resolved complex front-end issues, optimizing HTML, CSS, and JavaScript components to improve page load speeds by 30% and ensure UI consistency.",
        "Improved authentication flows and system security, increasing login efficiency and reliability for over 1,000 users.",
      ],
    },
    {
      title: "Full Stack Software Engineer",
      company: "Darwinbox Digital Solutions",
      period: "Jan 2022 – Jan 2023",
      techStack:
        "Angular, JavaScript, Node.js, Express.js, PHP (YII), MongoDB, MySQL, AWS (SQS, SNS), Linux, Git",
      achievements: [
        "Improved the Reports Microservice, increasing user engagement by 20%.",
        "Led code reviews and debugging sessions, reducing production issues by 35%.",
        "Developed Linux automation scripts for server monitoring, cutting incident resolution time by 35%.",
        "Built a Home Services Management app using Express.js, Node.js, AJAX, and MySQL.",
      ],
    },
  ]

  const certifications = [
    "Supervised Machine Learning: Regression and Classification — Coursera",
  ]

  return (
    <section className="relative py-20 bg-slate-900" ref={ref}>
      <div className="container mx-auto px-4">
        {/* About Me */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-8 text-center text-4xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <Card className="bg-slate-800/50 border-purple-500/20">
            <CardContent className="p-8">
              <p className="text-gray-300 leading-relaxed text-lg">
                Motivated and detail-oriented Full Stack Developer with hands-on
                experience in building, optimizing, and deploying scalable web
                applications using Node.js, Angular, and MongoDB. Strong
                understanding of front-end and back-end development, API
                integration, and AWS cloud services. Passionate about designing
                efficient systems and delivering reliable software solutions.
                Eager to contribute to dynamic engineering teams and grow as a
                software professional.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Education */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-blue-400" />
            <h2 className="text-3xl font-bold tracking-tighter text-white">
              Education
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-blue-500/20 hover:border-blue-500/40 transition-colors"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">
                    {edu.school}
                  </h3>
                  <p className="text-gray-300 font-medium mb-1">
                    {edu.degree}
                  </p>
                  <p className="text-gray-400 text-sm mb-1">
                    {edu.location}
                  </p>
                  <p className="text-gray-500 text-sm">{edu.period}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-8 h-8 text-purple-400" />
            <h2 className="text-3xl font-bold tracking-tighter text-white">
              Experience
            </h2>
          </div>

          <div className="grid gap-6">
            {experiences.map((experience, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/40 transition-colors"
              >
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-purple-400 mb-2">
                    {experience.title}
                  </h3>
                  <p className="text-xl text-gray-300 mb-2">
                    {experience.company}
                  </p>
                  <p className="text-gray-400 mb-4">{experience.period}</p>
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-blue-400">
                      Tech Stack:{" "}
                    </span>
                    <span className="text-sm text-gray-300">
                      {experience.techStack}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {experience.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-3 text-gray-300">
                        <span className="text-purple-400 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-7 h-7 text-blue-400" />
            <h2 className="text-2xl font-bold tracking-tighter text-white">
              Certifications
            </h2>
          </div>
          <Card className="bg-slate-800/50 border-blue-500/20 h-full">
            <CardContent className="p-6">
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex gap-3 text-gray-300">
                    <span className="text-blue-400">✓</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
