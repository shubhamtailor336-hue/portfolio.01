import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaArrowUp, FaCode, FaLaptopCode, FaServer, FaDatabase, FaPhone } from 'react-icons/fa';

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) setShowTopBtn(true);
      else setShowTopBtn(false);
    });
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleResumeClick = () => {
    alert("My resume is currently being updated! Please connect with me on LinkedIn or via Email in the meantime.");
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-darkBg text-slate-200 font-sans overflow-x-hidden relative">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 origin-left z-50" style={{ scaleX }} />

      {/* Background Animated Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-blue-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      {/* Sticky Navbar */}
      <nav className="fixed w-full z-40 glass-panel border-x-0 border-t-0 rounded-none px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Shubham.</div>
        <ul className="hidden md:flex space-x-8 font-medium">
          {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-blue-400 transition-colors">{item}</a>
            </li>
          ))}
        </ul>
        <button onClick={handleResumeClick} className="px-4 py-2 rounded-full border border-blue-500/50 hover:bg-blue-500/10 transition">Resume</button>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-32">
        
        {/* HERO SECTION */}
        <section className="min-h-[80vh] flex flex-col justify-center items-start">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="w-full">
            <motion.p variants={fadeIn} className="text-blue-400 font-mono mb-4">Welcome to my digital space</motion.p>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Shubham</span> 👋
            </motion.h1>
            <motion.h2 variants={fadeIn} className="text-2xl md:text-4xl font-bold text-slate-400 mb-6">
              I build <span className="text-slate-200">
                <Typewriter words={['Modern Web Apps.', 'MERN Stack Projects.', 'Interactive UIs.']} loop cursor cursorStyle='_' typeSpeed={70} deleteSpeed={50} delaySpeed={1000} />
              </span>
            </motion.h2>
            <motion.p variants={fadeIn} className="max-w-2xl text-lg text-slate-400 mb-10 leading-relaxed">
              A passionate B.Tech Computer Science student and aspiring MERN Stack Developer. I love transforming ideas into clean, scalable, and responsive digital experiences.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex gap-4">
              <a href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 font-bold hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all">View Projects</a>
              <a href="#contact" className="px-8 py-3 rounded-full glass-panel hover:bg-white/10 transition-all border border-blue-500/30">Contact Me</a>
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="pt-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-panel p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center"><FaLaptopCode className="mr-3 text-purple-500"/> About Me</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              I am a first-year B.Tech Computer Science Engineering student based in Bhopal, deeply passionate about building dynamic web applications. Currently specializing in the MERN stack, I focus on writing clean, accessible, and modern code. My journey involves continuous learning, daily coding practice, and a strong drive to master modern web technologies to solve real-world problems.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-panel p-6 bg-black/20">
                <h3 className="text-xl font-bold mb-4 text-blue-400">Education</h3>
                <div className="border-l-2 border-purple-500 pl-4 py-2 relative">
                  <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[7px] top-4 shadow-[0_0_10px_#a855f7]"></div>
                  <h4 className="font-bold text-lg">B.Tech Computer Science</h4>
                  <p className="text-sm text-slate-400 mb-1">First Year Student</p>
                  <p className="text-xs text-slate-500">Currently exploring advanced web architectures and data structures.</p>
                </div>
              </div>
              <div className="glass-panel p-6 bg-black/20">
                <h3 className="text-xl font-bold mb-4 text-blue-400">Languages</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1"><span>English</span><span>Professional</span></div>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden"><motion.div initial={{width:0}} whileInView={{width:'85%'}} transition={{duration:1}} className="h-full bg-gradient-to-r from-blue-500 to-purple-500"></motion.div></div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1"><span>Hindi</span><span>Native</span></div>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden"><motion.div initial={{width:0}} whileInView={{width:'100%'}} transition={{duration:1}} className="h-full bg-gradient-to-r from-blue-500 to-purple-500"></motion.div></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="pt-20">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl font-bold mb-10 text-center">Technical Arsenal</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Frontend', icon: <FaCode/>, skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
              { title: 'Backend', icon: <FaServer/>, skills: ['Node.js', 'Express.js'] },
              { title: 'Database & Tools', icon: <FaDatabase/>, skills: ['MongoDB', 'Git & GitHub', 'VS Code', 'Vercel'] }
            ].map((category, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-panel p-6 hover:-translate-y-2 transition-transform duration-300 group">
                <div className="text-3xl text-purple-400 mb-4 group-hover:text-blue-400 transition-colors">{category.icon}</div>
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, j) => (
                    <li key={j} className="flex items-center text-slate-300"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>{skill}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="pt-20">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl font-bold mb-10">Featured Projects</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: 'Explore India (Interactive)', 
                tech: 'HTML, CSS, Bootstrap, JS', 
                desc: 'A dynamic and responsive web experience showcasing the beauty of India with interactive JavaScript elements.',
                live: 'https://explore-ten-smoky.vercel.app/'
              },
              { 
                title: 'E-Commerce Interface', 
                tech: 'HTML, CSS, Bootstrap', 
                desc: 'A modern, clean frontend layout for an e-commerce platform featuring responsive product grids and navigation.',
                live: 'https://e-commerce-webpage-steel.vercel.app'
              },
              { 
                title: 'AI Study Platform', 
                tech: 'HTML, CSS', 
                desc: 'A visually appealing landing page designed for an AI-powered educational study tool.',
                live: 'https://ai-study-web-plum.vercel.app'
              },
              { 
                title: 'Explore India (UI Version)', 
                tech: 'HTML, CSS, Bootstrap', 
                desc: 'The initial static UI version of the Explore India project, focusing purely on structural design and Bootstrap grid systems.',
                live: 'https://explore-india-kas8.vercel.app/'
              }
            ].map((project, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-panel group overflow-hidden flex flex-col">
                <div className="p-8 flex-1 flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-[40px] group-hover:bg-purple-500/10 transition-colors"></div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors z-10">{project.title}</h3>
                  <p className="text-sm font-mono text-purple-400 mb-4 z-10">{project.tech}</p>
                  <p className="text-slate-400 mb-8 flex-1 z-10">{project.desc}</p>
                  <div className="flex gap-4 mt-auto z-10">
                    <a href="https://github.com/shubhamtailor336-hue" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition text-sm font-bold flex justify-center items-center">
                      <FaGithub className="mr-2"/> GitHub
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition text-sm font-bold flex justify-center items-center">
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="pt-20 pb-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="glass-panel p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full filter blur-[80px]"></div>
            
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-4xl font-extrabold mb-4">Let's Connect.</h2>
                <p className="text-slate-400 mb-8">Looking to collaborate on a MERN stack project or just want to say hi? My inbox is always open.</p>
                <div className="space-y-4">
                  <div className="flex items-center text-slate-300"><FaEnvelope className="mr-4 text-blue-400 text-xl"/> dev.shubhamtailor@gmail.com</div>
                  <div className="flex items-center text-slate-300"><FaPhone className="mr-4 text-green-400 text-xl"/> +91 6260961248</div>
                  <div className="flex items-center text-slate-300"><FaCode className="mr-4 text-purple-400 text-xl"/> Bhopal, MP, India</div>
                </div>
                <div className="flex gap-4 mt-8">
                  <a href="https://github.com/shubhamtailor336-hue" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-slate-700 hover:text-white transition-all transform hover:scale-110 text-xl">
                    <FaGithub/>
                  </a>
                  <a href="https://www.linkedin.com/in/shubham-tailor-177a21400" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 text-xl">
                    <FaLinkedin/>
                  </a>
                  <a href="https://www.instagram.com/mr_shubham_dharviya.76/?hl=en" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all transform hover:scale-110 text-xl">
                    <FaInstagram/>
                  </a>
                </div>
              </div>
              
              <form className="space-y-4">
                <div>
                  <input type="text" placeholder="Your Name" className="w-full bg-black/30 border border-glassBorder rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors placeholder-slate-500" />
                </div>
                <div>
                  <input type="email" placeholder="Your Email" className="w-full bg-black/30 border border-glassBorder rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors placeholder-slate-500" />
                </div>
                <div>
                  <textarea rows="4" placeholder="Your Message" className="w-full bg-black/30 border border-glassBorder rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors placeholder-slate-500 resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 font-bold hover:shadow-[0_0_15px_rgba(147,51,234,0.4)] transition-all text-white">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-glassBorder py-8 text-center text-slate-400 mt-10 backdrop-blur-md bg-black/20 relative z-10">
        <p>Designed & Developed with ❤️ by <span className="text-slate-200 font-medium">Shubham</span></p>
        <p className="text-sm mt-2">© {new Date().getFullYear()} All rights reserved.</p>
      </footer>

      {/* BACK TO TOP BUTTON */}
      {showTopBtn && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop} 
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-colors z-50">
          <FaArrowUp />
        </motion.button>
      )}
    </div>
  );
};

export default App;