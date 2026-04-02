import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  ChevronDown, 
  Plus, 
  Minus, 
  Star, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Dribbble,
  ArrowRight
} from "lucide-react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 md:px-12 ${isScrolled ? "bg-white/80 backdrop-blur-lg border-b border-gray-100 py-3" : "bg-transparent text-white"}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter">Boulevard™</span>
          <div className="hidden md:block h-1 w-1 rounded-full bg-brand-blue mt-1"></div>
          <span className="hidden md:block text-[10px] uppercase tracking-widest text-gray-400 font-bold ml-2">• France, 03:47 PM (GMT+2)</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {["About", "Service", "Project", "Team", "Reviews"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-brand-blue transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-blue transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95 ${isScrolled ? "bg-brand-charcoal text-white hover:bg-brand-blue" : "bg-white text-brand-charcoal hover:bg-brand-lime"}`}>
          Get Connected
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 md:px-12 overflow-hidden bg-[#0A0A0A] text-white">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#3A0CA3] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1A2BFF] rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400 mb-4 block">Agency that moves culture</span>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-8">
            Design studio that not only creates digital products but also experiences.
          </h1>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-[#CFFF04] text-[#0D0D0D] px-8 py-4 rounded-full font-black flex items-center gap-3 hover:gap-5 transition-all w-fit group"
          >
            Let's Collaborate 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <div className="md:max-w-xs text-right">
            <p className="text-gray-400 text-sm font-medium mb-2">(Scroll for more)</p>
            <div className="text-8xl md:text-[12rem] font-black tracking-tighter opacity-10 select-none">Boulevard</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-12"
            >
              Reshaping what exists, we're here to help you stand out—<span className="text-gray-400">with clarity, creativity, and edge.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <div className="w-12 h-12 rounded-full bg-[#CFFF04] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#0D0D0D] animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-[#1A2BFF] p-8 rounded-[24px] text-white flex flex-col justify-between aspect-square md:aspect-auto min-h-[300px]">
            <div className="w-12 h-12 bg-[#CFFF04] rounded-lg flex items-center justify-center rotate-12">
              <Plus className="text-[#0D0D0D]" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Made for the bold</p>
              <h3 className="text-2xl font-bold leading-tight">Design experiences, not just screens. Tell stories, not just taglines.</h3>
            </div>
          </div>

          <div className="relative rounded-[24px] overflow-hidden group aspect-square md:aspect-auto min-h-[300px]">
            <img 
              src="https://picsum.photos/seed/agency1/800/800" 
              alt="Studio" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-white uppercase tracking-widest">
              Est. 2010
            </div>
          </div>

          <div className="bg-[#F5F5F7] p-8 rounded-[24px] flex flex-col justify-between aspect-square md:aspect-auto min-h-[300px]">
            <div>
              <p className="text-xs text-gray-400 font-bold mb-1">(Growth)</p>
              <div className="text-6xl font-black tracking-tighter text-[#1A2BFF]">+32%</div>
            </div>
            <div className="flex justify-between items-end">
              <p className="text-sm font-medium text-gray-500 max-w-[150px]">Design experiences, not just screens.</p>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-12 border-t border-gray-100 gap-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">(About — 01)</span>
          <p className="text-sm text-gray-500 max-w-md text-center md:text-left">We help you to shape your ideas into visuals that resonate, disrupt, and last.</p>
          <a href="#" className="text-sm font-bold border-b-2 border-[#0D0D0D] pb-1 hover:text-[#1A2BFF] hover:border-[#1A2BFF] transition-all">Book a Call Now</a>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const services = [
    {
      title: "Brand Identity",
      description: "We specialize in crafting unique brand identities that resonate with audiences. Our expertise lies in understanding the essence of your brand and translating it into compelling visuals and narratives.",
      tags: ["Graphic Design", "Brand Name", "Logo Design", "Package Design", "Typography", "Color Scheme", "Voice and Tone"]
    },
    {
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful digital interfaces that prioritize user experience and conversion. We build systems that scale.",
      tags: ["Web Design", "Mobile App", "Design Systems", "Prototyping", "User Research"]
    },
    {
      title: "Development",
      description: "Bringing designs to life with clean, performant code. We use the latest technologies to ensure your product is future-proof.",
      tags: ["React", "Next.js", "Web3", "E-commerce", "Performance Optimization"]
    }
  ];

  return (
    <section id="service" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-gradient">Our Services</h2>
          <div className="md:max-w-sm">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 block mb-4">(Service — 02)</span>
            <p className="text-3xl font-bold tracking-tight">An agency that brings <span className="text-gray-400">passion</span> into every project.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            {services.map((service, index) => (
              <div key={index} className="border-t border-gray-200 py-8 first:border-t-0">
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex justify-between items-center group"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-sm font-bold text-gray-300">0{index + 1}.</span>
                    <h3 className={`text-3xl md:text-4xl font-bold transition-all ${openIndex === index ? "text-[#1A2BFF]" : "group-hover:translate-x-2"}`}>
                      {service.title}
                    </h3>
                  </div>
                  {openIndex === index ? <Minus className="text-[#1A2BFF]" /> : <Plus className="text-gray-300 group-hover:text-[#0D0D0D]" />}
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 pl-12">
                    <p className="text-gray-500 mb-8 max-w-lg leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-[#F5F5F7] rounded-full text-gray-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-5">
            <div className="relative rounded-[24px] overflow-hidden aspect-[4/5] bg-[#F5F5F7]">
              <img 
                src="https://picsum.photos/seed/service-img/800/1000" 
                alt="Service Visual" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="text-white">
                  <p className="text-4xl font-black">.us</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                  <ArrowUpRight className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "Chat Genius",
      category: "Website Design • Development",
      year: "2024 — Still on going",
      image: "https://picsum.photos/seed/proj1/1200/800"
    },
    {
      title: "Field Type",
      category: "Branding • Social Media",
      year: "2023 — Jan 2025",
      image: "https://picsum.photos/seed/proj2/1200/800"
    }
  ];

  return (
    <section id="project" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-gradient">Our Work</h2>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">(Project — 03)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden mb-6 bg-[#F5F5F7]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#1A2BFF]/0 group-hover:bg-[#1A2BFF]/10 transition-colors duration-500"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                  <ArrowUpRight className="text-white" />
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{project.year}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <div className="relative aspect-square rounded-[24px] overflow-hidden">
               <img 
                  src="https://picsum.photos/seed/proj3/600/600" 
                  alt="Project 3" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-lg font-bold">Rock Bottom</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-70">(Graphic Design — 2025)</p>
                </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
              We born in a shared studio loft with one mission: <span className="text-[#1A2BFF]">create work that doesn't blend in.</span>
            </h3>
            <button className="bg-[#CFFF04] text-[#0D0D0D] px-8 py-3 rounded-full font-black text-sm flex items-center gap-2 hover:gap-4 transition-all group">
              See All Projects <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Years of Experience", value: "15+" },
    { label: "Projects Completed", value: "50+" },
    { label: "Clients Worldwide", value: "20+" },
    { label: "Customer Satisfaction", value: "100%" }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-12">Agency Milestones</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-5xl md:text-7xl font-black tracking-tighter mb-4">{stat.value}</div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 max-w-[100px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  return (
    <section id="team" className="py-24 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-gradient leading-[0.8]">Man Behind<br/>The Work</h2>
          <div className="md:max-w-sm">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 block mb-4">(Team — 04)</span>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="Team" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 font-medium italic">From digital campaigns to full-stack brand systems, our small team shipped big things. Every single one, intentional.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative rounded-[24px] overflow-hidden aspect-square group">
            <img 
              src="https://picsum.photos/seed/founder/800/800" 
              alt="Founder" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 bg-[#0D0D0D] text-white px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
              We deliver
            </div>
          </div>

          <div className="bg-[#1A2BFF] p-8 rounded-[24px] text-white flex flex-col justify-between aspect-square">
            <div className="w-10 h-10 bg-[#CFFF04] rounded-lg flex items-center justify-center rotate-45">
              <Star className="text-[#0D0D0D] w-5 h-5 fill-[#0D0D0D]" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Global Recognition</p>
              <h3 className="text-3xl font-bold leading-tight">We thrive to create design that make impact—<span className="text-[#CFFF04]">not just impressions.</span></h3>
            </div>
          </div>

          <div className="bg-[#F5F5F7] p-8 rounded-[24px] flex flex-col justify-between aspect-square">
            <div>
              <p className="text-xs text-gray-400 font-bold mb-1">(Rating)</p>
              <div className="text-7xl font-black tracking-tighter text-[#1A2BFF]">4.9/5</div>
            </div>
            <div className="flex justify-between items-end">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                by 200K+ clients<br/>world-wide
              </div>
              <div className="flex items-center gap-1 text-emerald-500 font-bold">
                <Star className="w-4 h-4 fill-emerald-500" />
                <span>Trustpilot</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 p-8 rounded-[24px] bg-[#CFFF04] flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[#0D0D0D] font-bold max-w-md">Whether you're launching something new or reshaping what exists, we're here to help you stand out—with clarity, creativity, and edge.</p>
          <button className="bg-[#0D0D0D] text-white px-8 py-3 rounded-full font-black text-sm flex items-center gap-2 hover:gap-4 transition-all group">
            Start Your Project <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-gradient leading-[0.8]">Testimonials</h2>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0D0D0D] hover:text-white transition-all">
              <ChevronDown className="rotate-90 w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#0D0D0D] hover:text-white transition-all">
              <ChevronDown className="-rotate-90 w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 block mb-8">(Reviews — 05)</span>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-12">Words from the ones who know us best</p>
            
            <div className="mb-12">
              <div className="text-6xl font-black tracking-tighter text-[#1A2BFF]">+80%</div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Conversion Rate</p>
            </div>

            <div className="pt-12 border-t border-gray-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">• Working with brands that matter</p>
              <div className="grid grid-cols-2 gap-4">
                {["coinbase", "slack", "coinbase", "spotify"].map((brand, i) => (
                  <div key={i} className="h-16 rounded-xl border border-gray-100 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <span className="font-bold text-gray-400">{brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white"
            >
              <blockquote className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-12">
                "Working with Boulevard felt less like building with a creative partner. Every visual, every word—just hit right."
              </blockquote>
              <div className="flex items-center gap-4">
                <img src="https://i.pravatar.cc/100?img=33" alt="Guy Hawkins" className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-bold">Guy Hawkins</p>
                  <p className="text-xs text-gray-400 font-medium">Head of Product at Webflow</p>
                </div>
                <div className="ml-auto">
                  <span className="text-2xl font-black tracking-tighter opacity-20">Webflow</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="pt-24 pb-12 px-6 md:px-12 bg-[#0D0D0D] text-white rounded-t-[40px] md:rounded-t-[80px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Have any project in mind?</p>
            <a href="mailto:hello@boulevard.com" className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter hover:text-[#CFFF04] transition-colors break-all">
              hello@boulevard.com
            </a>
          </div>
          <button className="bg-white text-[#0D0D0D] px-8 py-4 rounded-full font-black flex items-center gap-3 hover:bg-[#CFFF04] transition-all group">
            Book a Call <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-12 border-t border-white/10">
          <div className="md:col-span-4">
            <p className="text-2xl font-black tracking-tighter mb-6">Boulevard™</p>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Work with our strategists, designers, and developers who deliver high-quality work with passion.
            </p>
          </div>
          
          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">Navigate</p>
            <ul className="space-y-3">
              {["Home", "Projects", "Service", "About", "Contact"].map(item => (
                <li key={item}><a href="#" className="text-sm font-medium hover:text-[#CFFF04] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">Social Media</p>
            <ul className="space-y-3">
              {["Instagram", "Twitter (X)", "LinkedIn", "Dribbble"].map(item => (
                <li key={item}><a href="#" className="text-sm font-medium hover:text-[#CFFF04] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col items-end justify-between">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-[#0D0D0D] transition-all cursor-pointer">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-[#0D0D0D] transition-all cursor-pointer">
                <Twitter className="w-4 h-4" />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-[#0D0D0D] transition-all cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </div>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-12 md:mt-0">
              © 2025 Boulevard Creative.
            </div>
          </div>
        </div>

        <div className="mt-24 flex justify-center">
           <div className="text-[15vw] font-black tracking-tighter opacity-5 select-none leading-none">Boulevard™</div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="selection:bg-[#CFFF04] selection:text-[#0D0D0D]">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Stats />
      <Team />
      <Testimonials />
      <Contact />
      
      {/* Back to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center z-40 hover:bg-[#CFFF04] hover:text-[#0D0D0D] transition-all"
      >
        <ArrowUpRight className="-rotate-45 w-5 h-5" />
      </button>
    </div>
  );
}
