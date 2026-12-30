import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Cpu, Terminal, Network, BrainCircuit, Layers3, Github, Menu, X, Command, ChevronDown, ExternalLink, Activity, BookOpen, Code2, Radio } from 'lucide-react';

const pillars = [
  { n:'01', title:'C++ & performance', desc:'Own the memory. Understand the cost of every abstraction. Build software that respects the machine.', tags:['C++20/23','Memory & ownership','Concurrency','Profiling'], icon:Code2 },
  { n:'02', title:'Linux & operating systems', desc:'Explore the boundary between applications and the kernel: processes, scheduling, virtual memory and system calls.', tags:['Linux kernel','Processes & threads','Virtual memory','System calls'], icon:Terminal },
  { n:'03', title:'Computer architecture', desc:'Understand the hardware beneath the code: instruction execution, cache hierarchies, CPUs and GPUs.', tags:['CPU pipelines','Caches','Assembly','GPU architecture'], icon:Cpu },
  { n:'04', title:'Python & AI execution', desc:'Learn enough of the modern ML stack to understand how tensors, models and GPU workloads actually execute.', tags:['NumPy','PyTorch','Autograd','CUDA fundamentals'], icon:BrainCircuit },
  { n:'05', title:'Networking & distributed systems', desc:'Follow data across machines. Study latency, protocols, consistency, replication and fault tolerance.', tags:['TCP/IP','Sockets','Replication','Consensus'], icon:Network },
];

const years = [
  { year:'2027', phase:'FOUNDATION', title:'Become dangerous with C++', desc:'Build a deep command of modern C++, memory ownership and performance engineering.', focus:['Pointers, references & object lifetimes','Stack, heap, RAII & smart pointers','Move semantics, templates & STL','Concurrency, profiling & optimization'], builds:['Custom dynamic array & string','Memory allocator','Multithreaded task scheduler','High-performance file parser','Basic HTTP server in C++'] },
  { year:'2028', phase:'THE MACHINE', title:'Understand the machine', desc:'Move beneath the language into operating systems, kernels and computer architecture.', focus:['Processes, threads & context switching','Virtual memory, page tables & system calls','Linux kernel, scheduling & filesystems','Assembly, CPU pipelines & branch prediction','Cache hierarchy, coherence & SIMD'], builds:['Miniature shell','Process and memory monitor','Educational OS modification','CPU cache benchmark suite'] },
  { year:'2029', phase:'SYSTEMS AT SCALE', title:'Connect machines and intelligence', desc:'Understand how services communicate, scale and execute modern AI workloads.', focus:['TCP/IP, UDP, DNS, HTTP & TLS','Sockets, routing, congestion & latency','Replication, sharding & load balancing','Consistency, consensus & fault tolerance','PyTorch, tensors, autograd & CUDA'], builds:['Distributed key-value store','Reverse proxy & load balancer','Distributed task queue','Small neural network','GPU inference experiment'] },
  { year:'2030', phase:'SPECIALIZATION', title:'Build serious systems', desc:'Bring the disciplines together through ambitious, measurable engineering projects.', focus:['Systems performance engineering','AI infrastructure & inference','Advanced memory and concurrency','GPU acceleration & distributed compute'], builds:['High-performance inference engine','Workload-optimized memory allocator','Distributed computation platform','Lightweight container runtime','C++ networking framework'] },
];

const resources = [
  { title:'A Tour of C++', author:'Bjarne Stroustrup', type:'BOOK', url:'https://www.stroustrup.com/Tour.html' },
  { title:'Operating Systems: Three Easy Pieces', author:'Remzi & Andrea Arpaci-Dusseau', type:'FREE TEXTBOOK', url:'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
  { title:"Computer Systems: A Programmer's Perspective", author:'Randal E. Bryant & David R. O’Hallaron', type:'BOOK', url:'https://csapp.cs.cmu.edu/' },
  { title:'Beej’s Guide to Network Programming', author:'Brian “Beej Jorgensen” Hall', type:'FREE GUIDE', url:'https://beej.us/guide/bgnet/' },
  { title:'PyTorch Tutorials', author:'PyTorch', type:'DOCUMENTATION', url:'https://pytorch.org/tutorials/' },
];

function App() {
  const [activeYear, setActiveYear] = useState('2027');
  const [menuOpen, setMenuOpen] = useState(false);
  const selected = years.find(y => y.year === activeYear)!;
  const jump = (id:string) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenuOpen(false); };
  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar glass">
      <a className="brand" href="#top" aria-label="Kernex home"><span className="brand-mark"><Command size={17}/></span><span>KERNEX<span className="brand-period">.</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#mission" onClick={()=>setMenuOpen(false)}>Mission</a><a href="#roadmap" onClick={()=>setMenuOpen(false)}>Roadmap</a><a href="#pillars" onClick={()=>setMenuOpen(false)}>Focus areas</a><a href="#library" onClick={()=>setMenuOpen(false)}>Library</a>
      </nav>
      <a className="top-cta" href="https://github.com/Shushirolsh-Dev/Kernex" target="_blank" rel="noreferrer">Follow the build <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero container">
        <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}}>
          <div className="eyebrow"><span className="live-dot"/> FOUR-YEAR ENGINEERING JOURNEY <span className="eyebrow-line"/></div>
          <h1>Understand<br/>the <span className="gradient-text">machine.</span></h1>
          <p className="hero-sub">A deliberate journey into the systems beneath modern software — from memory and processors to distributed infrastructure and AI execution.</p>
          <div className="hero-actions"><button className="button-primary" onClick={()=>jump('roadmap')}>Explore the roadmap <ArrowRight size={16}/></button><a className="button-quiet" href="https://github.com/Shushirolsh-Dev/Kernex" target="_blank" rel="noreferrer"><Github size={17}/> View source</a></div>
          <div className="hero-meta"><span><b>2027</b> START</span><i/><span><b>2030</b> HORIZON</span><i/><span><b>05</b> CORE DISCIPLINES</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.15}}>
          <div className="orbital orbital-a"/><div className="orbital orbital-b"/><div className="orbital orbital-c"/>
          <div className="core-glass"><div className="core-top"><span className="tiny-label">SYSTEMS / 001</span><Activity size={15}/></div><div className="core-symbol"><Cpu size={76} strokeWidth={1}/></div><div className="core-bottom"><span>HARDWARE</span><span className="core-dash"/> <span>SOFTWARE</span></div></div>
          <div className="float-card float-memory glass"><span className="float-icon"><Layers3 size={16}/></span><div><small>FOUNDATION</small><b>Memory & compute</b></div></div>
          <div className="float-card float-network glass"><span className="float-icon"><Radio size={16}/></span><div><small>AT SCALE</small><b>Distributed systems</b></div></div>
          <div className="visual-caption">FROM FIRST PRINCIPLES <span>↗</span></div>
        </motion.div>
      </section>

      <section className="ticker"><div className="ticker-track">{['MEMORY','COMPUTE','KERNELS','NETWORKS','PERFORMANCE','SYSTEMS'].map((t,i)=><span key={i}>{t}<b>✳</b></span>)}</div></section>

      <section className="mission-section container" id="mission">
        <div className="section-kicker">/ THE INTENT</div><div className="mission-grid"><h2>Not just writing code.<br/><span>Knowing what it costs.</span></h2><div className="mission-text"><p>The goal is not to collect languages or frameworks. It is to understand how software interacts with hardware, how operating systems manage resources, how computers communicate, and how high-performance systems are built.</p><p>This roadmap is a compass, not a contract. The work will evolve as understanding deepens.</p></div></div>
        <div className="principle-row"><div><span>01</span><b>Learn deeply</b><small>Understand, don't memorize.</small></div><div><span>02</span><b>Build constantly</b><small>Turn concepts into experiments.</small></div><div><span>03</span><b>Measure honestly</b><small>Benchmark before making claims.</small></div><div><span>04</span><b>Document openly</b><small>Share the process, not just wins.</small></div></div>
      </section>

      <section className="roadmap-section container" id="roadmap">
        <div className="section-heading"><div><div className="section-kicker">/ THE ROAD AHEAD</div><h2>Four years. <span>One direction.</span></h2></div><p>A progressive path from low-level foundations to systems that operate at scale.</p></div>
        <div className="roadmap-layout">
          <div className="year-list">{years.map(y=><button key={y.year} className={activeYear===y.year?'year-tab active':'year-tab'} onClick={()=>setActiveYear(y.year)}><span>{y.year}</span><b>{y.phase}</b><ChevronDown size={15}/></button>)}</div>
          <motion.div className="year-detail glass" key={selected.year} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.25}}>
            <div className="detail-top"><span className="detail-phase">{selected.phase}</span><span className="detail-year">{selected.year}</span></div>
            <h3>{selected.title}</h3><p className="detail-desc">{selected.desc}</p>
            <div className="detail-columns"><div><h4><BookOpen size={14}/> STUDY TRACK</h4>{selected.focus.map((f,i)=><div className="check-line" key={i}><span>0{i+1}</span>{f}</div>)}</div><div><h4><Code2 size={14}/> BUILD TRACK</h4>{selected.builds.map((f,i)=><div className="check-line" key={i}><span>↗</span>{f}</div>)}</div></div>
          </motion.div>
        </div>
        <div className="roadmap-foot"><span>THE SEQUENCE IS INTENTIONAL</span><span>FOUNDATIONS → SYSTEMS → SCALE → MASTERY</span></div>
      </section>

      <section className="pillars-section container" id="pillars">
        <div className="section-heading"><div><div className="section-kicker">/ THE DISCIPLINES</div><h2>Five connected <span>layers.</span></h2></div><p>Each field makes the others more meaningful. The real leverage lives in the connections.</p></div>
        <div className="pillar-grid">{pillars.map((p,i)=><motion.article className="pillar-card glass" key={p.n} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.06}}><div className="pillar-top"><span>{p.n} / 05</span><p.icon size={21}/></div><h3>{p.title}</h3><p className="pillar-desc">{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="library-section container" id="library">
        <div className="section-heading"><div><div className="section-kicker">/ THE REFERENCE SHELF</div><h2>Learn from the <span>greats.</span></h2></div><p>A living library of books, documentation and practical guides. Add to it as the journey unfolds.</p></div>
        <div className="resource-list">{resources.map((r,i)=><a className="resource-row" href={r.url} target="_blank" rel="noreferrer" key={r.title}><span className="resource-index">0{i+1}</span><div className="resource-main"><b>{r.title}</b><small>{r.author}</small></div><span className="resource-type">{r.type}</span><ExternalLink size={16}/></a>)}</div>
      </section>

      <section className="closing container"><div className="closing-card glass"><div className="closing-orb"/><div className="section-kicker">/ THE COMMITMENT</div><h2>Stay curious.<br/><span>Go deeper.</span></h2><p>Four years of deliberate practice. A public record of the work. One experiment at a time.</p><a href="https://github.com/Shushirolsh-Dev/Kernex" target="_blank" rel="noreferrer" className="button-primary">Follow the journey <ArrowUpRight size={16}/></a><span className="closing-note">STARTING 2027 · BUILT IN PUBLIC</span></div></section>
    </main>
    <footer className="footer container"><a className="brand" href="#top"><span className="brand-mark"><Command size={16}/></span><span>KERNEX<span className="brand-period">.</span></span></a><span>AN OPEN ENGINEERING JOURNAL · 2027—2030</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div>;
}
export default App;