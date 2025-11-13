"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "AWS DeepRacer – Reinforcement Learning Model",
      description:
        "Trained autonomous models using PPO reinforcement learning and designed reward functions for optimal performance.",
      techStack: ["Python", "TensorFlow", "NumPy", "AWS DeepRacer Console"],
      github: "https://github.com/reddyabhi2212",
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      id: 2,
      title: "Automated Code Documentation & Querying System (RAG)",
      description:
        "Built an AI-powered documentation system with natural language querying. Reduced manual documentation by 70% using Retrieval-Augmented Generation.",
      techStack: ["Python", "LLMs", "RAG", "Neo4j", "SQL"],
      github: "https://github.com/reddyabhi2212",
      gradient: "from-purple-600 to-pink-600",
    },
    {
      id: 3,
      title: "CI/CD Pipeline & Python App Deployment on AWS",
      description:
        "Automated CI/CD deployment with Terraform and Jenkins on AWS. Ensured high availability using Elastic Load Balancer and Route 53.",
      techStack: ["Terraform", "Jenkins", "AWS EC2", "Route 53", "Python", "MySQL"],
      github: "https://github.com/reddyabhi2212",
      gradient: "from-indigo-600 to-blue-600",
    },
  ]

  return (
    <section id="projects" className="bg-slate-950 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg">
            Innovative solutions leveraging AI, cloud infrastructure, and modern development practices
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-slate-900/50 border-slate-800 hover:border-purple-500/50 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={`h-2 w-20 rounded-full bg-gradient-to-r ${project.gradient} mb-4`} />
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-slate-800 text-blue-400 rounded-full border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-purple-500/30 text-purple-400 hover:bg-purple-500/10 bg-transparent"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View on GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
