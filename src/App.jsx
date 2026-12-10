import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, ArrowUp, BriefcaseBusiness, Check, ChevronRight, Cloud, Code2,
  Database, Globe2, HeartPulse, Mail, Menu,
  MessageCircle, MonitorCog, Phone, Rocket, ShieldCheck, Smartphone, X,
  Zap, GraduationCap, Car, House, ShoppingCart, Store, Factory, Landmark,
  Send, Palette, Network, Braces, Cpu,
} from 'lucide-react'

const company = {
  name: 'NebulaForge',
  email: 'hello@nebulaforge.example',
  phone: '+1 (555) 000-0000',
  whatsapp: 'https://wa.me/15550000000',
  linkedin: 'https://linkedin.com',
  github: 'https://github.com',
}

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Services', 'services'],
  ['Technologies', 'technologies'], ['Our Work', 'work'],
  ['Our Process', 'process'], ['Contact', 'contact'],
]

const services = [
  { icon: Globe2, title: 'Web Development', text: 'Fast, accessible and scalable web experiences built for real business outcomes.', tech: ['React', 'Java', 'Spring Boot'], items: ['Business and corporate websites', 'E-commerce platforms', 'Admin dashboards', 'Full-stack applications'] },
  { icon: Smartphone, title: 'Mobile App Development', text: 'Intuitive mobile products for Android and iOS, designed around your users.', tech: ['Flutter', 'Dart', 'REST APIs'], items: ['Android applications', 'iOS applications', 'Cross-platform apps', 'API integration'] },
  { icon: MonitorCog, title: 'Desktop Applications', text: 'Reliable Windows software for focused, high-performance business operations.', tech: ['C#', '.NET', 'WPF'], items: ['Windows applications', 'Management software', 'Billing systems', 'Enterprise tools'] },
  { icon: BriefcaseBusiness, title: 'Custom Software', text: 'Purpose-built systems that streamline workflows and reduce operational complexity.', tech: ['Java', 'Python', 'PostgreSQL'], items: ['CRM and ERP systems', 'Employee management', 'Workflow automation', 'Custom solutions'] },
  { icon: Palette, title: 'UI/UX Design', text: 'Clear visual systems and polished interfaces grounded in practical usability.', tech: ['Figma', 'Prototypes', 'Design Systems'], items: ['Website design', 'Mobile application design', 'Dashboard design', 'Wireframes'] },
  { icon: Network, title: 'API Development', text: 'Secure, documented integrations that keep your digital ecosystem connected.', tech: ['REST APIs', 'Java', 'Python'], items: ['REST API development', 'Backend integration', 'Third-party APIs', 'Authentication'] },
  { icon: Cloud, title: 'Cloud & DevOps', text: 'Automated delivery pipelines and dependable infrastructure for modern applications.', tech: ['AWS', 'Docker', 'GitHub'], items: ['Cloud deployment', 'Docker', 'CI/CD', 'Hosting and maintenance'] },
  { icon: ShieldCheck, title: 'Software Maintenance', text: 'Ongoing improvements that keep your software secure, fast and relevant.', tech: ['Testing', 'Monitoring', 'Security'], items: ['Bug fixing', 'Performance optimization', 'Security improvements', 'Feature enhancements'] },
]

const technologies = [
  { category: 'Frontend', icon: Braces, items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'] },
  { category: 'Backend', icon: Code2, items: ['Java', 'Spring Boot', 'Python', 'Django', 'REST APIs'] },
  { category: 'Mobile', icon: Smartphone, items: ['Flutter', 'Dart'] },
  { category: 'Desktop', icon: MonitorCog, items: ['C#', '.NET', 'Windows Forms', 'WPF'] },
  { category: 'Database', icon: Database, items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { category: 'Cloud & DevOps', icon: Cloud, items: ['AWS', 'Docker', 'Kubernetes', 'Git', 'GitHub'] },
]

const projects = [
  { title: 'Operations Workspace', category: 'Web Applications', description: 'A responsive concept for coordinating teams, projects and operational reporting.', stack: ['React', 'REST APIs', 'PostgreSQL'], type: 'blue', problem: 'Teams need a clear overview of work without switching between disconnected tools.', solution: 'A unified workspace concept with focused dashboards, structured workflows and reporting.', features: ['Role-based workspace', 'Project and task views', 'Operational reports', 'Responsive interface'] },
  { title: 'Field Service Companion', category: 'Mobile Applications', description: 'A mobile concept for field teams to manage assignments and service records.', stack: ['Flutter', 'Dart', 'REST APIs'], type: 'violet', problem: 'Field staff rely on fragmented communication and manual paperwork.', solution: 'A mobile-first concept that brings assignments, forms and status updates into one flow.', features: ['Assignment overview', 'Offline-ready forms', 'Service history', 'Status notifications'] },
  { title: 'Inventory Control Desk', category: 'Desktop Applications', description: 'A Windows software concept for stock, purchasing and warehouse visibility.', stack: ['C#', '.NET', 'WPF'], type: 'cyan', problem: 'Traditional inventory processes make accurate stock control slow and error-prone.', solution: 'A structured desktop interface for inventory movements, purchasing and audit trails.', features: ['Stock management', 'Purchase records', 'Warehouse views', 'Print-ready reports'] },
  { title: 'Enterprise Resource Suite', category: 'Enterprise Software', description: 'A modular concept for aligning departments, resources and internal workflows.', stack: ['Java', 'Spring Boot', 'MySQL'], type: 'orange', problem: 'Growing organizations need consistent processes across departments and locations.', solution: 'A scalable modular concept with shared data and configurable business workflows.', features: ['Department modules', 'Approval workflows', 'Resource planning', 'Role-based access'] },
]

const process = [
  ['Requirement Analysis', 'We clarify goals, users, constraints and the most valuable scope.'],
  ['Planning & Strategy', 'We shape architecture, milestones and an implementation roadmap.'],
  ['UI/UX Design', 'We turn requirements into clear flows, prototypes and visual systems.'],
  ['Development', 'We build in focused iterations with maintainable, tested code.'],
  ['Testing & Quality Assurance', 'We validate functionality, usability, responsiveness and reliability.'],
  ['Deployment', 'We prepare environments, release safely and verify production behavior.'],
  ['Maintenance & Support', 'We monitor, improve and support the product as needs evolve.'],
]

const industries = [
  ['Healthcare', HeartPulse, 'Secure digital tools for care teams and health services.'],
  ['Education', GraduationCap, 'Learning platforms, administration and student experiences.'],
  ['Automotive', Car, 'Connected operations, service tools and customer platforms.'],
  ['Real Estate', House, 'Property, listing and customer relationship solutions.'],
  ['E-commerce', ShoppingCart, 'Modern storefronts and connected commerce operations.'],
  ['Retail', Store, 'Point-of-sale, inventory and customer engagement systems.'],
  ['Manufacturing', Factory, 'Planning, tracking and process automation solutions.'],
  ['Finance', Landmark, 'Reliable dashboards and workflow-focused financial tools.'],
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={reduce ? {} : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return <Reveal className={`section-heading ${align}`}><span className="eyebrow"><span />{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</Reveal>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  const goTo = id => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <header className={`nav-shell ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container" aria-label="Primary navigation">
        <button className="brand" onClick={() => goTo('home')} aria-label="Go to home"><span className="brand-mark"><span /></span><span>{company.name}</span></button>
        <div className="nav-links">{navItems.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}</button>)}</div>
        <button className="nav-cta" onClick={() => goTo('contact')}>Let's Talk <ArrowRight size={16} /></button>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>{open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{navItems.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}<ChevronRight size={18} /></button>)}</motion.div>}</AnimatePresence>
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const goTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="trust-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span><Rocket size={14} /></span> Turning ideas into digital experiences</motion.div>
          <motion.h1 initial={reduce ? false : 'hidden'} animate="visible">
            {['We Transform', 'Ideas Into', 'Powerful Digital Solutions.'].map((line, i) => <span key={line} className="title-line"><motion.span variants={{ hidden: { y: '110%' }, visible: { y: 0 } }} transition={{ duration: 0.75, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span></span>)}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>We design, develop and deliver innovative digital products that help businesses grow, automate operations and stay ahead in a digital world.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}><button className="button primary" onClick={() => goTo('services')}>Explore Our Services <ArrowRight size={18} /></button><button className="button secondary" onClick={() => goTo('contact')}>Start Your Project</button></motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="code-window"><div className="window-bar"><i /><i /><i /><span>solution.tsx</span></div><div className="code-lines"><p><b>const</b> future = <em>await</em> build({'{'}</p><p>&nbsp;&nbsp;idea: <span>"your vision"</span>,</p><p>&nbsp;&nbsp;quality: <span>"premium"</span>,</p><p>&nbsp;&nbsp;scale: <span>"unlimited"</span></p><p>{'}'});</p></div><div className="window-status"><span><i />System ready</span><small>BUILD 2.4.0</small></div></div>
          <motion.div className="floating-card performance" animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}><span className="mini-icon"><Zap size={16} /></span><div><small>Performance</small><strong>98 / 100</strong></div></motion.div>
          <motion.div className="floating-card deploy" animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 0.5 }}><span className="status-dot" /><div><small>Deployment</small><strong>Ready</strong></div></motion.div>
          <div className="floating-chip chip-one">&lt;React /&gt;</div><div className="floating-chip chip-two">API.js</div>
        </motion.div>
      </div>
      <div className="hero-bottom container"><span>SOFTWARE ENGINEERING</span><div /><span>PRODUCT DESIGN</span><div /><span>DIGITAL INNOVATION</span></div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section"><div className="container about-layout"><Reveal className="about-visual"><div className="about-canvas"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="core"><Cpu size={48} /></div><div className="node node-a"><Code2 size={18} /></div><div className="node node-b"><Database size={18} /></div><div className="node node-c"><Cloud size={18} /></div></div></Reveal><div><SectionHeading eyebrow="About our company" title="Engineering digital products with purpose." text="We are a technology-driven software development agency delivering end-to-end digital solutions for startups, small businesses and enterprises." /><div className="about-grid">{[['Our Mission','Turn complex business challenges into simple, useful and dependable digital products.'],['Our Vision','Create technology that opens new possibilities and makes growth more attainable.'],['Our Approach','Combine thoughtful discovery, collaborative design and disciplined engineering.'],['Why Choose Us','Work with a focused team that values clarity, quality and long-term partnership.']].map(([title,text],i)=><Reveal className="about-item" delay={i*.07} key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></div></section>
  )
}

function Services() {
  const [expanded, setExpanded] = useState(null)
  return <section id="services" className="section section-tint"><div className="container"><SectionHeading align="center" eyebrow="What we build" title="Capabilities for every stage of your digital journey." text="From first concept to dependable software operations, we bring the disciplines needed to deliver complete solutions." /><div className="services-grid">{services.map((service,i)=>{const Icon=service.icon;const open=expanded===i;return <motion.article className={`service-card ${open?'open':''}`} key={service.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%4)*.06}}><div className="service-top"><span className="service-icon"><Icon size={23}/></span><span className="service-number">0{i+1}</span></div><h3>{service.title}</h3><p>{service.text}</p><div className="tech-tags">{service.tech.map(t=><span key={t}>{t}</span>)}</div><AnimatePresence>{open&&<motion.ul initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}>{service.items.map(item=><li key={item}><Check size={14}/>{item}</li>)}</motion.ul>}</AnimatePresence><button className="learn-more" onClick={()=>setExpanded(open?null:i)}>{open?'Show less':'Learn more'} <ArrowRight size={16}/></button></motion.article>})}</div></div></section>
}

function Technologies() {
  return <section id="technologies" className="section"><div className="container"><SectionHeading eyebrow="Technology stack" title="Modern tools. Practical choices." text="We select proven technologies for maintainability, performance and the needs of each product." /><div className="technology-layout">{technologies.map((group,i)=>{const Icon=group.icon;return <Reveal className="technology-card" delay={i*.05} key={group.category}><div className="technology-head"><span><Icon size={20}/></span><h3>{group.category}</h3></div><div className="technology-items">{group.items.map(item=><div key={item}><span className="tech-glyph">{item.slice(0,2).toUpperCase()}</span><strong>{item}</strong></div>)}</div></Reveal>})}</div></div></section>
}

function ProjectVisual({ type, title }) {
  return <div className={`project-visual ${type}`} aria-label={`${title} concept preview`}><div className="mock-sidebar"><i/><i/><i/><i/></div><div className="mock-content"><div className="mock-top"><span/><span/></div><div className="mock-cards"><i/><i/><i/></div><div className="mock-chart"><i/><i/><i/><i/><i/><i/><i/></div></div></div>
}

function Work() {
  const [filter,setFilter]=useState('All')
  const [selected,setSelected]=useState(null)
  const filters=['All','Web Applications','Mobile Applications','Desktop Applications','Enterprise Software']
  const visible=filter==='All'?projects:projects.filter(p=>p.category===filter)
  useEffect(()=>{document.body.style.overflow=selected?'hidden':'';return()=>{document.body.style.overflow=''}},[selected])
  return <section id="work" className="section section-tint"><div className="container"><SectionHeading eyebrow="Concept showcase" title="A preview of the experiences we can build." text="These are illustrative concept projects, not representations of past client work." /><div className="filter-row">{filters.map(item=><button className={filter===item?'active':''} key={item} onClick={()=>setFilter(item)}>{item}</button>)}</div><motion.div layout className="projects-grid"><AnimatePresence mode="popLayout">{visible.map(project=><motion.article layout key={project.title} className="project-card" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.96}}><ProjectVisual type={project.type} title={project.title}/><div className="project-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-footer"><div className="tech-tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div><button onClick={()=>setSelected(project)} aria-label={`View details for ${project.title}`}><ArrowUp size={16}/></button></div></div></motion.article>)}</AnimatePresence></motion.div></div>
    <AnimatePresence>{selected&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={()=>setSelected(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{opacity:0,y:30,scale:.98}} animate={{opacity:1,y:0,scale:1}} onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close project details"><X/></button><ProjectVisual type={selected.type} title={selected.title}/><div className="modal-content"><span className="project-category">{selected.category} · Concept project</span><h2 id="project-modal-title">{selected.title}</h2><p>{selected.description}</p><div className="modal-columns"><div><h3>Problem</h3><p>{selected.problem}</p></div><div><h3>Solution</h3><p>{selected.solution}</p></div></div><h3>Main features</h3><ul className="feature-list">{selected.features.map(feature=><li key={feature}><Check size={15}/>{feature}</li>)}</ul><div className="tech-tags">{selected.stack.map(t=><span key={t}>{t}</span>)}</div></div></motion.div></motion.div>}</AnimatePresence>
  </section>
}

function Process() {
  return <section id="process" className="section"><div className="container"><SectionHeading align="center" eyebrow="Our process" title="A clear path from idea to reliable software." /><div className="process-grid">{process.map(([title,text],i)=><Reveal className="process-step" delay={i*.06} key={title}><span className="step-number">{String(i+1).padStart(2,'0')}</span><div className="step-dot"><span/></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
}

function Industries() {
  return <section className="section section-tint"><div className="container"><SectionHeading eyebrow="Industries" title="Built around the realities of your sector." /><div className="industries-grid">{industries.map(([title,Icon,text],i)=><Reveal className="industry-card" delay={(i%4)*.05} key={title}><Icon size={24}/><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
}

function WhyUs() {
  const items = [
    ['Custom-built solutions','Software shaped around your processes, users and goals.'],
    ['Modern technologies','Practical technology choices with a clear implementation strategy.'],
    ['Scalable architecture','A strong foundation that can grow with product and user demand.'],
    ['Responsive design','Consistent experiences across desktop, tablet and mobile screens.'],
    ['Quality assurance','Structured testing for functionality, usability and reliability.'],
    ['Transparent communication','Clear milestones, honest updates and straightforward decisions.'],
    ['Reliable maintenance','Continued support for improvements, issues and operational needs.'],
    ['Client-focused development','Your priorities guide planning, implementation and refinement.'],
  ]
  return <section className="section"><div className="container why-layout"><SectionHeading eyebrow="Why choose us" title="A dependable partner for ambitious digital work." text="We focus on the details that turn good ideas into useful, lasting products." /><div className="why-grid">{items.map(([title,text],i)=><Reveal className="why-card" delay={(i%4)*.04} key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></Reveal>)}</div></div></section>
}

function Contact() {
  const [form,setForm]=useState({name:'',email:'',phone:'',company:'',project:'',budget:'',message:''})
  const [errors,setErrors]=useState({})
  const [status,setStatus]=useState('')
  const update=e=>setForm({...form,[e.target.name]:e.target.value})
  const submit=e=>{
    e.preventDefault()
    const next={}
    if(!form.name.trim()) next.name='Please enter your name.'
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email='Please enter a valid email address.'
    if(!form.project) next.project='Please select a project type.'
    if(!form.message.trim()) next.message='Please describe your project.'
    setErrors(next)
    if(Object.keys(next).length){setStatus('Please review the highlighted fields.');return}
    const subject=encodeURIComponent(`Project inquiry: ${form.project}`)
    const body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone||'Not provided'}\nCompany: ${form.company||'Not provided'}\nProject: ${form.project}\nBudget: ${form.budget||'Not specified'}\n\nProject description:\n${form.message}`)
    setStatus('Your email app will open with the inquiry details. Nothing is sent until you send it.')
    window.location.href=`mailto:${company.email}?subject=${subject}&body=${body}`
  }
  const fieldProps=name=>({name,value:form[name],onChange:update,'aria-invalid':!!errors[name],'aria-describedby':errors[name]?`${name}-error`:undefined})
  return <section id="contact" className="section contact-section"><div className="container contact-layout"><div className="contact-copy"><SectionHeading eyebrow="Start a conversation" title="Have a project in mind? Let's build it well." text="Tell us what you are planning. We will help you clarify the next practical step." /><div className="contact-details"><a href={`mailto:${company.email}`}><span><Mail size={18}/></span><div><small>Email</small><strong>{company.email}</strong></div></a><a href={`tel:${company.phone}`}><span><Phone size={18}/></span><div><small>Phone</small><strong>{company.phone}</strong></div></a><a href={company.whatsapp} target="_blank" rel="noreferrer"><span><MessageCircle size={18}/></span><div><small>WhatsApp</small><strong>Start a conversation</strong></div></a></div></div>
    <motion.form className="contact-form" onSubmit={submit} noValidate initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="form-grid"><label>Full Name *<input {...fieldProps('name')} placeholder="Your name"/>{errors.name&&<small id="name-error">{errors.name}</small>}</label><label>Email Address *<input {...fieldProps('email')} type="email" placeholder="you@company.com"/>{errors.email&&<small id="email-error">{errors.email}</small>}</label><label>Phone Number<input {...fieldProps('phone')} type="tel" placeholder="+1 555 000 0000"/></label><label>Company Name<input {...fieldProps('company')} placeholder="Your company"/></label><label>Type of Project *<select {...fieldProps('project')}><option value="">Select project type</option><option>Web Development</option><option>Mobile App</option><option>Desktop Application</option><option>Custom Software</option><option>UI/UX Design</option><option>API & Integration</option><option>Cloud & DevOps</option></select>{errors.project&&<small id="project-error">{errors.project}</small>}</label><label>Project Budget<select {...fieldProps('budget')}><option value="">Select a range</option><option>Under $5,000</option><option>$5,000 - $15,000</option><option>$15,000 - $30,000</option><option>$30,000+</option><option>Not sure yet</option></select></label></div><label>Project Description *<textarea {...fieldProps('message')} rows="5" placeholder="Describe the problem, goals and desired outcome..."/>{errors.message&&<small id="message-error">{errors.message}</small>}</label><button className="button primary submit-button" type="submit">Prepare Inquiry <Send size={17}/></button>{status&&<p className={`form-status ${Object.keys(errors).length?'error':''}`} role="status">{status}</p>}</motion.form>
  </div></section>
}

function Footer() {
  const goTo=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  return <footer><div className="container footer-grid"><div className="footer-brand"><button className="brand" onClick={()=>goTo('home')}><span className="brand-mark"><span/></span><span>{company.name}</span></button><p>A software development studio creating practical, scalable digital products for ambitious businesses.</p><div className="socials"><a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href={company.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href={`mailto:${company.email}`} aria-label="Email"><Mail size={17}/></a></div></div><div><h3>Company</h3><button onClick={()=>goTo('about')}>About Us</button><button onClick={()=>goTo('process')}>Our Process</button><button onClick={()=>goTo('work')}>Our Work</button><button onClick={()=>goTo('contact')}>Contact</button></div><div><h3>Services</h3><button onClick={()=>goTo('services')}>Web Development</button><button onClick={()=>goTo('services')}>Mobile Apps</button><button onClick={()=>goTo('services')}>Desktop Software</button><button onClick={()=>goTo('services')}>Custom Software</button></div><div><h3>Get in touch</h3><a href={`mailto:${company.email}`}>{company.email}</a><a href={`tel:${company.phone}`}>{company.phone}</a><button onClick={()=>goTo('contact')}>Start a project <ArrowRight size={14}/></button></div></div><div className="container footer-bottom"><span>© 2026 {company.name}. All rights reserved.</span><div><button>Privacy</button><button>Terms</button></div></div></footer>
}

function App() {
  const [loading,setLoading]=useState(true)
  const [showTop,setShowTop]=useState(false)
  useEffect(()=>{
    const timer=setTimeout(()=>setLoading(false),700)
    const handler=()=>setShowTop(window.scrollY>700)
    window.addEventListener('scroll',handler,{passive:true})
    return()=>{clearTimeout(timer);window.removeEventListener('scroll',handler)}
  },[])
  return <>
    <AnimatePresence>{loading&&<motion.div className="loader" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}><div className="loader-mark"><span/></div><small>{company.name}</small></motion.div>}</AnimatePresence>
    <Header/><main><Hero/><About/><Services/><Technologies/><Work/><Process/><Industries/><WhyUs/><Contact/></main><Footer/>
    <AnimatePresence>{showTop&&<motion.button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.8}}><ArrowUp size={18}/></motion.button>}</AnimatePresence>
  </>
}

export default App
