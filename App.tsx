
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from './data';
import StarBackground from './components/StarBackground';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Initial entrance animation delay
    const timer = setTimeout(() => setShowContent(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    // Default to dark mode
    document.documentElement.classList.add('dark');
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <StarBackground isDarkMode={isDarkMode} />
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <AnimatePresence>
        {!showContent && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white tracking-tighter mb-4">
                TUE<span className="text-blue-500">.</span>DEV
              </h1>
              <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full animate-pulse"></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-6xl mx-auto px-4 pt-24 pb-20">
        <motion.section 
          id="hero"
          className="min-h-[80vh] flex flex-col justify-center items-center text-center space-y-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl overflow-hidden border-4 border-blue-500/30 shadow-2xl mx-auto mb-8 rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://picsum.photos/400/400" 
                alt={portfolioData.name}
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-1 rounded-lg font-bold shadow-lg transform rotate-6">
              Hi, I'm Tue!
            </div>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-4xl md:text-7xl font-heading font-extrabold tracking-tight">
            {portfolioData.name}
          </motion.h2>
          
          <motion.div variants={itemVariants} className="flex items-center space-x-2 text-xl md:text-3xl text-blue-500 font-medium font-heading">
            <span className="h-px w-8 bg-blue-500"></span>
            <span>{portfolioData.role}</span>
            <span className="h-px w-8 bg-blue-500"></span>
          </motion.div>

          <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed italic">
            "Biến ý tưởng thành những hệ thống số mạnh mẽ và mượt mà."
          </motion.p>

          <motion.div variants={itemVariants} className="pt-8 flex flex-wrap justify-center gap-4">
            <a href="#projects" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all shadow-lg shadow-blue-500/20 transform hover:-translate-y-1">
              Xem Dự Án
            </a>
            <a href="#contact" className={`px-8 py-3 border rounded-full font-semibold transition-all transform hover:-translate-y-1 ${
              isDarkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-100'
            }`}>
              Liên Hệ Ngay
            </a>
          </motion.div>
        </motion.section>

        {/* About Section */}
        <motion.section 
          id="about" 
          className="py-20 scroll-mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <motion.div variants={itemVariants} className="md:col-span-5 space-y-6">
              <h3 className="text-3xl font-heading font-bold border-l-4 border-blue-500 pl-4 uppercase tracking-wider">
                Giới Thiệu
              </h3>
              <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {portfolioData.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-blue-500 uppercase">Ngày sinh</p>
                  <p className="font-medium">{portfolioData.birthDate}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-blue-500 uppercase">Email</p>
                  <p className="font-medium break-all">{portfolioData.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-blue-500 uppercase">Điện thoại</p>
                  <p className="font-medium">{portfolioData.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-blue-500 uppercase">Địa chỉ</p>
                  <p className="font-medium">{portfolioData.address}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="md:col-span-7">
              <div className={`p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-xl`}>
                <h4 className="text-xl font-heading font-bold mb-6 flex items-center">
                  <i className="fa-solid fa-graduation-cap text-blue-500 mr-3"></i> Học Vấn
                </h4>
                {portfolioData.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-blue-500/30 pb-4 last:pb-0">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 bg-blue-500 rounded-full"></div>
                    <p className="text-sm text-blue-500 font-bold mb-1">{edu.period}</p>
                    <h5 className="font-bold text-lg mb-1">{edu.school}</h5>
                    <p className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{edu.major}</p>
                  </div>
                ))}
                
                <hr className={`my-8 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`} />
                
                <h4 className="text-xl font-heading font-bold mb-6 flex items-center">
                  <i className="fa-solid fa-trophy text-blue-500 mr-3"></i> Giải Thưởng
                </h4>
                <div className="space-y-4">
                  {portfolioData.awards.map((award, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <span className="text-sm text-blue-500 font-bold whitespace-nowrap pt-1">{award.date}</span>
                      <p className="font-medium">{award.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Experience Section */}
        <motion.section 
          id="experience" 
          className="py-20 scroll-mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 variants={itemVariants} className="text-3xl font-heading font-bold border-l-4 border-blue-500 pl-4 uppercase tracking-wider mb-12">
            Kinh Nghiệm Làm Việc
          </motion.h3>

          <div className="space-y-12">
            {portfolioData.experience.map((exp, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className={`group p-8 rounded-3xl border transition-all hover:shadow-2xl hover:-translate-y-1 ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-800 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-500/50'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h4 className="text-2xl font-bold group-hover:text-blue-500 transition-colors">{exp.role}</h4>
                    <p className="text-lg text-blue-500 font-semibold">{exp.company}</p>
                  </div>
                  <span className={`mt-2 md:mt-0 px-4 py-1 rounded-full text-sm font-bold ${
                    isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.descriptions.map((desc, i) => (
                    <li key={i} className="flex items-start">
                      <i className="fa-solid fa-check text-blue-500 mt-1.5 mr-3 flex-shrink-0 text-xs"></i>
                      <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{desc}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          id="skills" 
          className="py-20 scroll-mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 variants={itemVariants} className="text-3xl font-heading font-bold border-l-4 border-blue-500 pl-4 uppercase tracking-wider mb-12">
            Kỹ Năng Công Nghệ
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard title="Frontend" skills={portfolioData.skills.frontend} icon="fa-laptop-code" isDarkMode={isDarkMode} />
            <SkillCard title="Backend" skills={portfolioData.skills.backend} icon="fa-server" isDarkMode={isDarkMode} />
            <SkillCard title="Database" skills={portfolioData.skills.database} icon="fa-database" isDarkMode={isDarkMode} />
            <SkillCard title="DevOps" skills={portfolioData.skills.devops} icon="fa-gears" isDarkMode={isDarkMode} />
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects" 
          className="py-20 scroll-mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 variants={itemVariants} className="text-3xl font-heading font-bold border-l-4 border-blue-500 pl-4 uppercase tracking-wider mb-12 text-center md:text-left">
            Dự Án Tiêu Biểu
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioData.projects.map((project, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className={`flex flex-col rounded-3xl overflow-hidden border transition-all ${
                  isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center relative group">
                  <div className="text-blue-500 opacity-20 group-hover:scale-110 transition-transform duration-700">
                    <i className="fa-solid fa-code text-9xl"></i>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-sm">
                    <span className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold">Xem chi tiết</span>
                  </div>
                </div>
                <div className="p-8 flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="text-2xl font-bold font-heading">{project.title}</h4>
                    <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">{project.period}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-400">Khách hàng: {project.client}</p>
                  <p className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{project.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className={`text-xs px-2 py-1 rounded-md border ${
                        isDarkMode ? 'border-slate-700 text-slate-400 bg-slate-800' : 'border-slate-200 text-slate-500 bg-slate-50'
                      }`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          id="contact" 
          className="py-20 scroll-mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className={`rounded-[3rem] overflow-hidden p-12 relative ${isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white shadow-2xl shadow-blue-500/40'}`}>
            <div className="absolute top-0 right-0 p-12 text-white/10">
              <i className="fa-solid fa-paper-plane text-[15rem] -rotate-12 translate-x-20 -translate-y-20"></i>
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-center md:text-left">
                <h3 className="text-4xl md:text-5xl font-heading font-extrabold leading-tight">
                  Bạn đã sẵn sàng để bắt đầu một dự án mới?
                </h3>
                <p className="text-blue-100 text-lg">
                  Hãy liên hệ với tôi ngay để cùng nhau tạo ra những sản phẩm tuyệt vời nhất.
                </p>
                <div className="flex flex-col space-y-4 pt-4">
                  <a href={`mailto:${portfolioData.email}`} className="flex items-center space-x-4 group justify-center md:justify-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all">
                      <i className="fa-solid fa-envelope"></i>
                    </div>
                    <span className="text-xl font-medium border-b border-transparent group-hover:border-white transition-all">{portfolioData.email}</span>
                  </a>
                  <a href={`tel:${portfolioData.phone}`} className="flex items-center space-x-4 group justify-center md:justify-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all">
                      <i className="fa-solid fa-phone"></i>
                    </div>
                    <span className="text-xl font-medium border-b border-transparent group-hover:border-white transition-all">{portfolioData.phone}</span>
                  </a>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl text-slate-900 shadow-xl">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-bold text-slate-500 uppercase mb-2">Họ tên</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Nguyễn Văn A" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-500 uppercase mb-2">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="example@gmail.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-500 uppercase mb-2">Lời nhắn</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="Tôi muốn hỏi về..."></textarea>
                  </div>
                  <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all transform active:scale-95 shadow-lg shadow-blue-500/20">
                    Gửi lời nhắn
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className={`py-12 border-t text-center ${isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
        <p className="font-medium">© {new Date().getFullYear()} - Nguyễn Phúc Tuệ. Developed with React & Tailwind.</p>
        <div className="flex justify-center space-x-6 mt-6">
          <a href="#" className="hover:text-blue-500 transition-colors"><i className="fa-brands fa-github text-2xl"></i></a>
          <a href="#" className="hover:text-blue-500 transition-colors"><i className="fa-brands fa-linkedin text-2xl"></i></a>
          <a href="#" className="hover:text-blue-500 transition-colors"><i className="fa-brands fa-facebook text-2xl"></i></a>
        </div>
      </footer>
    </div>
  );
};

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: string;
  isDarkMode: boolean;
}

const SkillCard: React.FC<SkillCardProps> = ({ title, skills, icon, isDarkMode }) => (
  <div className={`p-6 rounded-3xl border transition-all hover:border-blue-500/30 ${
    isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-lg shadow-slate-200/50'
  }`}>
    <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
      <i className={`fa-solid ${icon} text-xl`}></i>
    </div>
    <h4 className="text-xl font-bold mb-4 font-heading">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, i) => (
        <span key={i} className={`px-3 py-1 rounded-full text-xs font-semibold ${
          isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
        }`}>
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export default App;
