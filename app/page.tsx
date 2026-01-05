"use client"

import { useState, useEffect } from "react"
import { motion, useScroll } from "framer-motion"
import { Github, Linkedin, Mail, Download, ExternalLink, Menu, X, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import Particles from "./Particles"

export default function Portfolio() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <PortfolioContent />
    </ThemeProvider>
  )
}

function PortfolioContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const unsubscribe = scrollY.onChange((latest) => {
      setIsScrolled(latest > 50)
    })
    return () => unsubscribe()
  }, [scrollY])

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && !(event.target as Element).closest(".relative")) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMenuOpen])

  const projects = [
    {
      title: "Restaurant Website",
      description:
        "A responsive website for a restaurant featuring menu display and reservation capabilities.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      github: "#",
      live: "https://food-web-amber.vercel.app",
    },
    {
      title: "Car Lot Website",
      description:
        "An online showcase for a car dealership allowing users to browse available vehicle inventory.",
      tech: ["React", "Next.js", "Tailwind CSS"],
      github: "#",
      live: "https://ecomog-lot.vercel.app",
    },
    {
      title: "Tech Institute Website",
      description:
        "A tech educational platform providing information about courses, admissions, and campus life.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      github: "#",
      live: "https://codeverse-iota-six.vercel.app",
    },
  ]

  const generatePDFResume = async () => {
    // Dynamically import jsPDF
    const { jsPDF } = await import("jspdf")

    const doc = new jsPDF()

    // Colors
    const primaryColor = [41, 128, 185] // Blue
    const secondaryColor = [52, 73, 94] // Dark gray
    const lightGray = [149, 165, 166]

    // Helper function to add text with word wrapping
    const addWrappedText = (text: string, x: number, y: number, maxWidth: number, lineHeight = 5) => {
      const lines = doc.splitTextToSize(text, maxWidth)
      let currentY = y
      lines.forEach((line: string) => {
        doc.text(line, x, currentY)
        currentY += lineHeight
      })
      return currentY
    }

    // Header Section
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.rect(0, 0, 210, 45, "F")

    // Name
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("OJO RACHAEL IFEOLUWA", 20, 20)

    // Title
    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.text("Full Stack Developer ", 20, 30)

    // Contact Info
    doc.setFontSize(10)
    doc.text("Email: devrachaelojo@gmail.com", 20, 38)
    doc.text("Location: Nigeria", 120, 38)
    doc.text("Portfolio: UltraTech", 170, 38)

    // Reset text color
    doc.setTextColor(0, 0, 0)

    let yPosition = 55

    // Professional Summary
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("PROFESSIONAL SUMMARY", 20, yPosition)

    // Underline
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 8
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")

    const summary =
      "Passionate full-stack developer with 1 year of experience creating beautiful, functional, and user-centered digital experiences. Expertise in modern web technologies with a perfect blend of technical skills and creative vision. Proven track record of transforming complex problems into elegant solutions."
    yPosition = addWrappedText(summary, 20, yPosition, 170, 4)

    yPosition += 8

    // Technical Skills
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("TECHNICAL SKILLS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont("helvetica", "bold")

    // Frontend Skills
    doc.text("Frontend Development:", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, Framer Motion, Vue.js", 25, yPosition + 4)

    yPosition += 12
    doc.setFont("helvetica", "bold")
    doc.text("Backend Development:", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("Node.js, Express.js, MongoDB, PostgreSQL, RESTful APIs", 25, yPosition + 4)

    yPosition += 12
    doc.setFont("helvetica", "bold")
    doc.text("Tools & Technologies:", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("Git, GitHub, Figma, Vercel", 25, yPosition + 4)

    yPosition += 15

    // Professional Experience
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("PROFESSIONAL EXPERIENCE", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)

    // Experience 1
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("Frontend Developer (ReactJS)", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("FEMTECH IT Company | 2025 - Present", 120, yPosition)

    yPosition += 6
    doc.setFontSize(10)
    const exp1 =
      "• Developed responsive, mobile-first web applications using ReactJS\n• Integrated RESTful APIs and collaborated with backend developers\n• Optimized application performance, improving load times and user experience\n• Participated in Agile development processes including sprint planning and reviews\n• Performed testing and debugging to ensure application stability"
    yPosition = addWrappedText(exp1, 25, yPosition, 165, 4)

    yPosition += 8

    // Experience 2
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("Frontend DevOps Intern", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("HNG Internship | 2025", 120, yPosition)

    yPosition += 6
    doc.setFontSize(10)
    const exp2 =
      "• Built and maintained frontend features using ReactJS within a distributed remote team\n• Utilized Git and GitHub for version control and collaborative development\n• Implemented basic CI/CD workflows using GitHub Actions for automated builds and deployments\n• Assisted with deployment processes and environment configuration"
    yPosition = addWrappedText(exp2, 25, yPosition, 165, 4)

    yPosition += 8

    // Experience 3
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("Assistant Tutor", 20, yPosition)
    doc.setFont("helvetica", "normal")
    doc.text("Codeverse Hub | 2023 - 2025", 120, yPosition)

    yPosition += 6
    doc.setFontSize(10)
    const exp3 =
      "• Assisted in teaching web development concepts to students\n• Provided mentorship and guidance on coding projects\n• Helped organize and facilitate coding workshops and events"
    yPosition = addWrappedText(exp3, 25, yPosition, 165, 4)

    // Check if we need a new page
    if (yPosition > 250) {
      doc.addPage()
      yPosition = 20
    } else {
      yPosition += 15
    }

    // Featured Projects
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("FEATURED PROJECTS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)

    // Project 1
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Restaurant Website", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj1 =
      "A responsive website for a restaurant featuring menu display and reservation capabilities. Built with React, Tailwind CSS, and Framer Motion."
    yPosition = addWrappedText(proj1, 25, yPosition, 165, 4)

    yPosition += 6

    // Project 2
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Car Lot Website", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj2 =
      "An online showcase for a car dealership allowing users to browse available vehicle inventory. Built with React, Next.js, and Tailwind CSS."
    yPosition = addWrappedText(proj2, 25, yPosition, 165, 4)

    yPosition += 6

    // Project 3
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Tech Institute Website", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj3 =
      "An educational platform providing information about courses, admissions, and campus life. Built with React, TypeScript, and Tailwind CSS."
    yPosition = addWrappedText(proj3, 25, yPosition, 165, 4)

    yPosition += 6

    // Project 4
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Cooperative Society Web Application", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj4 =
      "Built a full-stack system for managing savings, loans, and attendance. Implemented secure CRUD operations and dynamic UI components. Tech: ReactJS, Node.js, MySQL."
    yPosition = addWrappedText(proj4, 25, yPosition, 165, 4)

    yPosition += 6

    // Project 5
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Church Website", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj5 = "Developed a responsive website with a modern user interface. Tech: ReactJS, Tailwind CSS."
    yPosition = addWrappedText(proj5, 25, yPosition, 165, 4)

    yPosition += 6

    // Project 6
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Facebook Clone", 20, yPosition)
    yPosition += 5
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const proj6 =
      "Designed a simplified Facebook-style UI including authentication layout. Tech: HTML, CSS."
    yPosition = addWrappedText(proj6, 25, yPosition, 165, 4)

    yPosition += 15

    // Certifications
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("CERTIFICATIONS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")

    const certifications = [
      "Web Design & Application Development - FEMTECH",
      "JavaScript Algorithms & Data Structures - freeCodeCamp",
      "Responsive Web Design - freeCodeCamp",
    ]

    certifications.forEach((cert) => {
      doc.text(`• ${cert}`, 25, yPosition)
      yPosition += 6
    })

    yPosition += 8

    // Soft Skills
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("SOFT SKILLS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.text(
      "Problem Solving, Team Collaboration, Communication, Time Management, Continuous Learning",
      25,
      yPosition,
    )

    yPosition += 15

    // Education
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
    doc.text("EDUCATION", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)

    yPosition += 10
    doc.setTextColor(0, 0, 0)

    const educationItems = [
      {
        school: "Kwara State University, Malete",
        degree: "Bachelor of Science (B.Sc.) in Computer Science",
        year: "2023 - 2025",
      },
      {
        school: "Kwara State Polytechnic, Ilorin",
        degree: "Higher National Diploma (HND) in Electrical/Electronics Engineering",
        year: "2019 - 2021",
      },
      {
        school: "Kwara State Polytechnic, Ilorin",
        degree: "Ordinary National Diploma (OND) in Electrical/Electronics Engineering",
        year: "2015 - 2017",
      },
    ]

    educationItems.forEach((item) => {
      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.text(item.school, 20, yPosition)
      doc.text(item.year, 170, yPosition)
      yPosition += 5
      doc.setFontSize(10)
      doc.setFont("helvetica", "normal")
      doc.text(item.degree, 20, yPosition)
      yPosition += 10
    })

    // Footer
    doc.setFontSize(8)
    doc.setTextColor(lightGray[0], lightGray[1], lightGray[2])
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, 20, 285)
    doc.text("Ojo Rachael Ifeoluwa - Full Stack Developer", 120, 285)

    // Save the PDF
    doc.save("Ojo_Rachael_Ifeoluwa_Resume.pdf")
  }

  const handleResumeDownload = () => {
    generatePDFResume()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <motion.nav
        className={`fixed top-4 left-1/2 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border shadow-lg rounded-full"
            : "bg-transparent w-full -translate-x-1/2"
        }`}
        animate={{
          width: isScrolled ? "auto" : "100%",
          x: "-50%",
          borderRadius: isScrolled ? "9999px" : "0px",
          paddingLeft: isScrolled ? 24 : 24,
          paddingRight: isScrolled ? 24 : 24,
          paddingTop: isScrolled ? 12 : 20,
          paddingBottom: isScrolled ? 12 : 20,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className={`flex items-center justify-between h-full ${isScrolled ? "space-x-6" : "max-w-7xl mx-auto"}`}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold whitespace-nowrap"
          >
            UltraTech
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {!isScrolled ? (
              <>
                <a href="#home" className="hover:text-primary transition-colors">
                  Home
                </a>
                <a href="#about" className="hover:text-primary transition-colors">
                  About
                </a>
                <a href="#projects" className="hover:text-primary transition-colors">
                  Projects
                </a>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </>
            ) : (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="hover:bg-primary/10"
                >
                  {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </Button>

                {/* Dropdown Menu for Shrunk Navbar */}
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-2 bg-background/95 backdrop-blur-md border rounded-lg shadow-lg p-4 min-w-[150px] z-50"
                  >
                    <div className="flex flex-col space-y-3">
                      <a
                        href="#home"
                        className="hover:text-primary transition-colors text-sm py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Home
                      </a>
                      <a
                        href="#about"
                        className="hover:text-primary transition-colors text-sm py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        About
                      </a>
                      <a
                        href="#projects"
                        className="hover:text-primary transition-colors text-sm py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Projects
                      </a>
                      <a
                        href="#contact"
                        className="hover:text-primary transition-colors text-sm py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Contact
                      </a>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
            <Button onClick={handleResumeDownload} variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Resume
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-background border-b p-4 mt-4 rounded-lg"
          >
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Home
              </a>
              <a href="#about" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                About
              </a>
              <a href="#projects" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Projects
              </a>
              <a href="#contact" className="hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
              <Button onClick={handleResumeDownload} variant="outline" size="sm" className="w-fit">
                <Download className="w-4 h-4 mr-2" />
                Resume
              </Button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section with Particles Background */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden">
        {/* Particles Background */}
        <div style={{ width: "100%", height: "600px", position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
          <Particles
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={400}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="w-35 h-35 md:w-40 md:h-40 mx-auto mb-6 relative">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl bg-gradient-to-br from-primary/10 to-primary/5 mt-10">
                  <img
                    src="/img1.jpg"
                    alt="Ojo Rachael Ifeoluwa"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative ring */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-pulse"></div>
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-transparent blur-xl -z-10"></div>
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Ojo Rachael Ifeoluwa
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-medium">
              Full Stack Developer
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              I create beautiful, functional, and user-centered digital experiences. Passionate about turning ideas into
              reality through clean code and thoughtful design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button size="lg" className="text-lg px-8 shadow-lg hover:shadow-xl transition-shadow">
              <Mail className="w-5 h-5 mr-2" />
              devrachaelojo@gmail.com
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-background/80 backdrop-blur-sm hover:bg-background/90 shadow-lg hover:shadow-xl transition-all"
              onClick={handleResumeDownload}
            >
              <Download className="w-5 h-5 mr-2" />
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center space-x-6 mt-12"
          >
            <a
              href="https://www.tiktok.com/@richgirl84_96?_r=1&_t=ZS-92oPb3xOU0v"
              className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/rachael-ojo-b5446022b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://x.com/ultratech_IFE"
              className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40"
            >
              <Twitter className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm a passionate full-stack developer who transforms complex problems into elegant solutions. With a
              perfect blend of technical expertise and creative vision, I craft digital experiences that not only look
              stunning but perform flawlessly.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Card className="p-6 h-full bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="p-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/70 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary-foreground">RI</span>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-4">Ojo Rachael Ifeoluwa</h3>
                  <p className="text-muted-foreground text-center mb-6">
                    Full Stack Developer based in Nigeria
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>1+ Year Experience</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>6 Projects Completed</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span>Available for Freelance</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Skills & Technologies */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-semibold mb-6">Technical Expertise</h3>

                  <div className="space-y-6">
                    {/* Frontend */}
                    <div>
                      <h4 className="font-medium mb-3 text-primary">Frontend Development</h4>
                      <div className="flex flex-wrap gap-2">
                        {["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vue.js"].map(
                          (skill, index) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                              viewport={{ once: true }}
                              className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
                            >
                              {skill}
                            </motion.span>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Backend */}
                    <div>
                      <h4 className="font-medium mb-3 text-primary">Backend Development</h4>
                      <div className="flex flex-wrap gap-2">
                        {["Node.js", "Python", "Express.js", "MongoDB", "PostgreSQL", "Firebase"].map(
                          (skill, index) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                              viewport={{ once: true }}
                              className="bg-secondary/80 text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium hover:bg-secondary transition-colors"
                            >
                              {skill}
                            </motion.span>
                          ),
                        )}
                      </div>
                    </div>

                    {/* Tools & Others */}
                    <div>
                      <h4 className="font-medium mb-3 text-primary">Tools & Others</h4>
                      <div className="flex flex-wrap gap-2">
                        {["Git", "AWS", "Figma", "Vercel"].map((skill, index) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium hover:bg-muted/80 transition-colors"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-center mb-12">Professional Journey</h3>
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/20"></div>

                {/* Experience items */}
                <div className="space-y-12">
                  {[
                    {
                      year: "2025 - Present",
                      title: "Frontend Developer (ReactJS)",
                      company: "FEMTECH IT Company",
                      description:
                        "Developed responsive, mobile-first web applications using ReactJS. Integrated RESTful APIs and collaborated with backend developers to optimize application performance.",
                      side: "left",
                    },
                    {
                      year: "2025",
                      title: "Frontend DevOps Intern",
                      company: "HNG Internship",
                      description:
                        "Built and maintained frontend features using ReactJS within a distributed remote team. Utilized Git, GitHub, and GitHub Actions for CI/CD workflows.",
                      side: "right",
                    },
                    {
                      year: "2023 - 2025",
                      title: "Assistant Tutor",
                      company: "Codeverse Hub",
                      description:
                        "Assisted in teaching web development concepts to students and provided mentorship on coding projects.",
                      side: "left",
                    },
                  ].map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: exp.side === "left" ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className={`flex items-center ${exp.side === "right" ? "flex-row-reverse" : ""}`}
                    >
                      <div className={`w-1/2 ${exp.side === "left" ? "pr-8 text-right" : "pl-8"}`}>
                        <Card className="p-4 hover:shadow-lg transition-shadow">
                          <CardContent className="p-0">
                            <div className="text-sm text-primary font-medium mb-1">{exp.year}</div>
                            <h4 className="font-semibold mb-1">{exp.title}</h4>
                            <div className="text-sm text-muted-foreground mb-2">{exp.company}</div>
                            <p className="text-sm leading-relaxed">{exp.description}</p>
                          </CardContent>
                        </Card>
                      </div>
                      <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>
                      <div className="w-1/2"></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and passion for development.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span key={tech} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                      <Button size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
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

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Work Together</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your
              ideas to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button size="lg" className="text-lg px-8">
                <Mail className="w-5 h-5 mr-2" />
                devrachaelojo@gmail.com
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={handleResumeDownload}>
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </div>

            <div className="flex justify-center space-x-8">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-8 h-8" />
              </a>
              <a
                href="mailto:devtachaelojo@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-8 h-8" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Ojo Rachael Ifeoluwa. Built with React, Next.js, and Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  )
}
