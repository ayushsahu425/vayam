
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X,
  HeartHandshake, GraduationCap, Stethoscope, Laptop,
  Sprout, Users, Palette, HandHeart, ShieldCheck,
  FileText, Mail, Phone, MapPin, Facebook, Instagram,
  Linkedin, Copy, Check, Sparkles, Globe2, Send
} from 'lucide-react';

type Project = {
  title: string;
  category: string;
  desc: string;
  image: string;
  tag: string;
};

const projects: Project[] = [
  {
    title: 'Kidney Disease & Hepatitis Screening',
    category: 'Healthcare',
    desc: 'Community health screening and awareness initiatives supporting early identification and preventive healthcare.',
    image: '/images/ckd-hepatitis-screening.webp',
    tag: 'Preventive healthcare'
  },
  {
    title: 'Village Telehealth Support',
    category: 'Healthcare',
    desc: 'Exploring accessible digital healthcare services for rural communities.',
    image: '/images/village-telehealth.webp',
    tag: 'Rural healthcare'
  },
  {
    title: 'Home-based Palliative Care',
    category: 'Healthcare',
    desc: 'Supporting elderly and vulnerable individuals through compassionate home-based care.',
    image: '/images/palliative-home-care.webp',
    tag: 'Care & dignity'
  },
  {
    title: 'First Aid & Health Volunteer Training',
    category: 'Healthcare',
    desc: 'Practical first-aid awareness and volunteer training for safer communities.',
    image: '/images/first-aid-training.webp',
    tag: 'Volunteer training'
  },
  {
    title: 'Stroke Rehabilitation Support',
    category: 'Healthcare',
    desc: 'Supporting rehabilitation and mobility assistance for individuals requiring physical support.',
    image: '/images/stroke-rehabilitation.webp',
    tag: 'Rehabilitation'
  },
  {
    title: 'Merit Scholarships',
    category: 'Education',
    desc: 'Educational assistance and scholarship support to encourage students to pursue their ambitions.',
    image: '/images/merit-scholarship.webp',
    tag: 'Learning access'
  },
  {
    title: 'Disability Support & Inclusive Education',
    category: 'Education',
    desc: 'Promoting inclusion, accessibility and support for persons with disabilities.',
    image: '/images/disability-support.webp',
    tag: 'Inclusive society'
  },
  {
    title: 'Digital Literacy & E-health Awareness',
    category: 'Digital',
    desc: 'Encouraging digital awareness and accessible technology-enabled healthcare.',
    image: '/images/village-telehealth.webp',
    tag: 'Digital inclusion'
  },
  {
    title: 'Women & Youth Empowerment',
    category: 'Livelihoods',
    desc: 'Encouraging leadership, participation and sustainable livelihood opportunities.',
    image: '/images/family-youth-counselling.webp',
    tag: 'Empowerment'
  },
  {
    title: 'Traditional & Folk Arts Promotion',
    category: 'Culture',
    desc: 'Preserving traditional arts, cultural identity and Kerala heritage.',
    image: '/images/community-tree-planting.jpeg',
    tag: 'Cultural heritage'
  },
  {
    title: 'Food Distribution & Disaster Relief',
    category: 'Community',
    desc: 'Food assistance and humanitarian support for communities facing hardship and disasters.',
    image: '/images/food-support.webp',
    tag: 'Humanitarian support'
  },
  {
    title: 'Flood Relief & Community Assistance',
    category: 'Community',
    desc: 'Community assistance and relief support during challenging situations.',
    image: '/images/flood-relief-community.webp',
    tag: 'Disaster response'
  },
  {
    title: 'Senior Citizens Wellness Club',
    category: 'Community',
    desc: 'Promoting wellbeing, companionship and dignity among senior citizens.',
    image: '/images/senior-citizens-wellness.webp',
    tag: 'Healthy ageing'
  },
  {
    title: 'Family & Youth Counselling',
    category: 'Community',
    desc: 'Encouraging family wellbeing, emotional support and positive youth development.',
    image: '/images/family-youth-counselling.webp',
    tag: 'Family wellbeing'
  },
  {
    title: 'Meditation & Stress Relief',
    category: 'Community',
    desc: 'Promoting mindfulness, meditation and awareness of personal wellbeing.',
    image: '/images/meditation-stress-relief.webp',
    tag: 'Mental wellbeing'
  },
  {
    title: 'Environmental Sustainability',
    category: 'Community',
    desc: 'Encouraging environmental awareness, tree planting and greener communities.',
    image: '/images/community-tree-planting.jpeg',
    tag: 'Go green'
  }
];

const sectors = [
  {
    icon: GraduationCap,
    title: 'Educational empowerment',
    text: 'Scholarships, educational sponsorship and learning support.'
  },
  {
    icon: Users,
    title: 'Skill development & employability',
    text: 'Skills and pathways that strengthen confidence and opportunity.'
  },
  {
    icon: Laptop,
    title: 'Technology & digital literacy',
    text: 'Digital access, literacy and e-health awareness.'
  },
  {
    icon: Sprout,
    title: 'Entrepreneurship & livelihood',
    text: 'Sustainable livelihoods and enterprise opportunities.'
  },
  {
    icon: Stethoscope,
    title: 'Healthcare awareness & wellbeing',
    text: 'Preventive health, screening and community wellbeing.'
  },
  {
    icon: HandHeart,
    title: 'Women & youth empowerment',
    text: 'Leadership, participation and self-reliance.'
  },
  {
    icon: Palette,
    title: 'Cultural & heritage development',
    text: 'Preserving traditional arts, values and heritage.'
  },
  {
    icon: Globe2,
    title: 'Sustainable community development',
    text: 'Resilient, inclusive and environmentally aware communities.'
  }
];

const nav = [
  ['About', 'about'],
  ['Our work', 'work'],
  ['Projects', 'projects'],
  ['Governance', 'governance'],
  ['Resources', 'resources'],
  ['Contact', 'contact']
];

const bank = [
  { label: 'Account name', value: 'Vayam Trithala Global Foundation' },
  { label: 'Bank', value: 'HDFC Bank' },
  { label: 'Account number', value: '50200124042802' },
  { label: 'IFSC', value: 'HDFC0005349' },
  { label: 'Branch', value: 'Pathirippala, Palakkad, Kerala' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General enquiry',
    message: ''
  });

  const [sent, setSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const filtered = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const copyBank = async () => {
    await navigator.clipboard.writeText(
      bank.map(x => `${x.label}: ${x.value}`).join('\n')
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();

    const body =
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Subject: ${form.subject}\n\n${form.message}`;

    window.location.href =
      `mailto:vtgfoundation2019@gmail.com?subject=${encodeURIComponent(
        `Website enquiry: ${form.subject}`
      )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <>
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
        <a
          className="brand"
          href="#top"
          onClick={e => {
            e.preventDefault();
            go('top');
          }}
        >
          <img src="/images/brochure-img-1.png" alt="VTGF emblem" />
          <span>
            <b>VAYAM TRITHALA</b>
            <strong>GLOBAL FOUNDATION</strong>
            <small>EMPOWERMENT OVER DEPENDENCY</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, id]) => (
            <button key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}

          <button className="nav-donate" onClick={() => go('donate')}>
            Support us <ArrowUpRight size={15} />
          </button>
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">

        {/* HERO SECTION */}

        <section className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-content">
            <div className="eyebrow">
              <span />
              SECTION 8 NOT-FOR-PROFIT COMPANY
              <span className="eyebrow-line" />
            </div>

            <h1>
              Empowerment
              <br />
              over <em>dependency.</em>
            </h1>

            <p className="hero-copy">
              Building an empowered, educated, healthy and self-reliant
              society — one community at a time.
            </p>

            <div className="hero-actions">
              <button className="btn btn-lime" onClick={() => go('work')}>
                Explore our work <ArrowRight size={17} />
              </button>

              <button className="btn btn-outline" onClick={() => go('about')}>
                Discover VTGF <ArrowDown size={16} />
              </button>
            </div>

            <div className="hero-meta">
              <span><b>2019</b> Established</span>
              <i />
              <span><b>Kerala</b> Based in Thrithala</span>
              <i />
              <span><b>Section 8</b> Not-for-profit</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-main">
              <img
                src="/images/flood-relief-distribution.webp"
                alt="VTGF community relief and humanitarian support"
              />
            </div>

            <div className="photo-label">
              <span className="label-dot" />
              <span>
                Stronger communities
                <br />
                <b>start together.</b>
              </span>
            </div>

            <div className="hero-photo-small">
              <img
                src="/images/community-tree-planting.jpeg"
                alt="Community volunteers participating in tree planting"
              />
            </div>

            <div className="hero-stamp">
              <HeartHandshake size={25} />
              <span>
                People first.
                <br />
                Always.
              </span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>01 / 04</span>
            <div className="hero-bottom-rule" />
            <span>TOGETHER WE TRANSFORM</span>
          </div>
        </section>

        {/* TICKER */}

        <section className="ticker">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i}>
                EDUCATION <b>✳</b> HEALTH <b>✳</b> LIVELIHOODS <b>✳</b>
                CULTURE <b>✳</b> COMMUNITY <b>✳</b> SELF-RELIANCE <b>✳</b>
              </span>
            ))}
          </div>
        </section>

        {/* ABOUT */}

        <section className="section about-section" id="about">
          <div className="section-kicker">01 — WHO WE ARE</div>

          <div className="about-grid">
            <div>
              <h2>
                Change that
                <br />
                <span>lasts beyond today.</span>
              </h2>

              <p className="lead">
                Vayam Trithala Global Foundation (VTGF) is a not-for-profit
                company registered under Section 8 of the Companies Act,
                2013, based in Thrithala, Palakkad, Kerala.
              </p>
            </div>

            <div className="about-copy">
              <p>
                Established in 2019, the Foundation believes lasting change
                comes not from temporary relief, but from giving people
                the education, skills, values and confidence to shape
                their own future.
              </p>

              <p>
                We work with children, youth, women, senior citizens and
                rural families through education support, skill development,
                digital literacy, preventive healthcare, palliative care,
                disaster relief and the preservation of Kerala’s traditional
                arts and cultural heritage.
              </p>

              <p>
                Every programme is guided by one principle —
                <b> empowerment over dependency</b> — and delivered with
                transparent governance, trained volunteers and partner
                institutions.
              </p>

              <button className="text-link" onClick={() => go('governance')}>
                Our governance & identity <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div className="identity-strip">
            <div>
              <span className="identity-icon"><ShieldCheck /></span>
              <small>Legal identity</small>
              <b>Section 8 Company</b>
              <span>Companies Act, 2013</span>
            </div>

            <div>
              <span className="identity-icon"><MapPin /></span>
              <small>Registered office</small>
              <b>Thrithala, Palakkad</b>
              <span>Kerala, India — 679534</span>
            </div>

            <div>
              <span className="identity-icon"><CalendarIcon /></span>
              <small>Established</small>
              <b>4 February 2019</b>
              <span>Building for the long term</span>
            </div>

            <div>
              <span className="identity-icon"><HeartHandshake /></span>
              <small>Our principle</small>
              <b>Empowerment</b>
              <span>Over dependency</span>
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}

        <section className="vision-section">
          <div className="vision-image">
            <img
              src="/images/community-tree-planting.jpeg"
              alt="Community environmental development"
            />
            <div className="image-caption">
              ROOTED IN CULTURE. <b>OPEN TO THE FUTURE.</b>
            </div>
          </div>

          <div className="vision-content">
            <div className="section-kicker light">
              02 — OUR NORTH STAR
            </div>

            <div className="vision-block">
              <span className="mini-label">OUR VISION</span>

              <h2>
                A society where
                <br />
                <em>everyone can thrive.</em>
              </h2>

              <p>
                To build an empowered, educated, culturally rooted,
                technologically enabled and self-sustainable society
                where every individual has the opportunity to live with
                dignity, knowledge, health, social responsibility and
                economic independence.
              </p>
            </div>

            <div className="vision-divider" />

            <div className="vision-block mission">
              <span className="mini-label">OUR MISSION</span>

              <h3>
                Turn opportunity
                <br />
                into independence.
              </h3>

              <ul>
                <li>
                  Deliver structured programmes in education, skill
                  development and digital literacy.
                </li>
                <li>
                  Promote preventive healthcare and support elders,
                  persons with disabilities and vulnerable families.
                </li>
                <li>
                  Empower women and youth through leadership,
                  entrepreneurship and sustainable livelihoods.
                </li>
                <li>
                  Preserve cultural heritage, ethics and social harmony
                  through accountable governance.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* OUR WORK */}

        <section className="section work-section" id="work">
          <div className="section-kicker">03 — WHERE WE FOCUS</div>

          <div className="section-heading">
            <div>
              <h2>
                Eight pathways.
                <br />
                <span>One shared purpose.</span>
              </h2>
            </div>

            <p>
              Our work is connected by a simple belief: communities
              flourish when people have the tools, knowledge and support
              to shape their own futures.
            </p>
          </div>

          <div className="sector-grid">
            {sectors.map((s, i) => (
              <article className="sector-card" key={s.title}>
                <div className="sector-top">
                  <span>0{i + 1}</span>
                  <s.icon size={25} strokeWidth={1.6} />
                </div>

                <h3>{s.title}</h3>
                <p>{s.text}</p>

                <div className="sector-arrow">
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section className="projects-section" id="projects">
          <div className="section projects-inner">
            <div className="section-kicker light">
              04 — FROM INTENTION TO ACTION
            </div>

            <div className="section-heading projects-heading">
              <div>
                <h2>
                  Work that meets
                  <br />
                  <em>real needs.</em>
                </h2>
              </div>

              <p>
                Explore the programmes and activities listed in the
                Foundation profile. Select a focus area to discover more.
              </p>
            </div>

            <div className="filters">
              {[
                'All',
                'Healthcare',
                'Education',
                'Digital',
                'Livelihoods',
                'Culture',
                'Community'
              ].map(f => (
                <button
                  key={f}
                  className={activeFilter === f ? 'filter-active' : ''}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="project-grid">
              {filtered.map(p => (
                <article
                  className="project-card"
                  key={p.title}
                  onClick={() => setSelected(p)}
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter') setSelected(p);
                  }}
                >
                  <div className="project-image">
                    <img src={p.image} alt={p.title} />

                    <span>{p.tag}</span>

                    <button
                      aria-label={`Read about ${p.title}`}
                      onClick={e => {
                        e.stopPropagation();
                        setSelected(p);
                      }}
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>

                  <div className="project-info">
                    <small>{p.category.toUpperCase()}</small>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>

                    <span className="read-more">
                      Explore programme <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="project-note">
              <Sparkles size={17} />
              <span>
                Programmes shown are drawn from the Foundation profile.
                Detailed project outcomes, beneficiary numbers and case
                studies can be added as verified information becomes
                available.
              </span>
            </div>
          </div>
        </section>

        {/* IMPACT */}

        <section className="impact-band">
          <div className="impact-image">
            <img
              src="/images/stroke-rehabilitation.webp"
              alt="Community rehabilitation and healthcare assistance"
            />
          </div>

          <div className="impact-copy">
            <span className="mini-label">OUR APPROACH</span>

            <h2>
              Not just support.
              <br />
              <em>A stronger tomorrow.</em>
            </h2>

            <p>
              We aim to create the conditions for people and communities
              to become more resilient, capable and independent. Every
              partnership can help turn that ambition into practical action.
            </p>

            <button className="btn btn-dark" onClick={() => go('partnerships')}>
              Build with us <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="impact-number">
            VTGF
            <span>COMMUNITY FIRST</span>
          </div>
        </section>

        {/* GOVERNANCE */}

        <section className="section governance-section" id="governance">
          <div className="section-kicker">05 — TRUST & ACCOUNTABILITY</div>

          <div className="section-heading">
            <div>
              <h2>
                Good work needs
                <br />
                <span>good governance.</span>
              </h2>
            </div>

            <p>
              We believe transparency and accountable governance are
              essential to building lasting trust with communities,
              institutions and partners.
            </p>
          </div>

          <div className="governance-grid">
            <div className="governance-card governance-dark">
              <ShieldCheck size={30} />
              <h3>Institutional identity</h3>
              <p>
                Registered as a Section 8 not-for-profit company under
                the Companies Act, 2013.
              </p>
              <span>COMPANY REGISTRATION</span>
            </div>

            <div className="governance-card">
              <FileText size={28} />
              <h3>Statutory information</h3>
              <p>
                Key identification and registration details are presented
                below for institutional reference.
              </p>
              <span>COMPLIANCE DETAILS</span>
            </div>

            <div className="team-placeholder">
              <div className="team-icon">
                <Users size={27} />
              </div>

              <div>
                <small>LEADERSHIP & ADVISORY</small>
                <h3>People behind the purpose.</h3>

                <p>
                  Trustee, director, management and advisory profiles
                  will be published after the Foundation supplies
                  approved names, designations, photographs and biographies.
                </p>

                <button className="text-link" onClick={() => go('contact')}>
                  Share governance details <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>

          <div className="compliance-wrap">
            <div className="compliance-title">
              <h3>Registration & compliance</h3>
              <span>As stated in the organisation profile</span>
            </div>

            <div className="compliance-grid">
              <Compliance
                label="Corporate Identity Number"
                value="U85300KL2019NPL056634"
              />
              <Compliance
                label="Incorporation"
                value="4 February 2019"
              />
              <Compliance
                label="NGO Darpan ID"
                value="KL/2026/1083399"
              />
              <Compliance
                label="PAN"
                value="AAGCV7889R"
              />
              <Compliance
                label="TAN"
                value="CHNV03574E"
              />
              <Compliance
                label="CSR Registration"
                value="CSR00110906"
              />
              <Compliance
                label="12A Registration"
                value="To be added"
                pending
              />
              <Compliance
                label="80G Registration"
                value="To be added"
                pending
              />
            </div>

            <p className="compliance-footnote">
              12A and 80G registration numbers are marked “To be added”
              in the supplied brochure. Please provide verified details
              before publishing these as approved registrations.
            </p>
          </div>
        </section>

        {/* PARTNERSHIPS */}

        <section className="partnership-section" id="partnerships">
          <div className="partnership-copy">
            <div className="section-kicker light">
              06 — WORK WITH VTGF
            </div>

            <h2>
              Good partnerships
              <br />
              create <em>greater impact.</em>
            </h2>

            <p>
              We welcome conversations with CSR teams, companies,
              educational institutions, healthcare providers, community
              organisations and individual supporters who share our
              commitment to self-reliant communities.
            </p>

            <button className="btn btn-lime" onClick={() => go('contact')}>
              Start a conversation <ArrowRight size={17} />
            </button>
          </div>

          <div className="partner-orbit">
            <div className="orbit-ring ring-a" />
            <div className="orbit-ring ring-b" />

            <div className="orbit-center">
              <HeartHandshake size={40} />
              <span>TOGETHER</span>
            </div>

            <div className="orbit-chip chip-one">CSR partners</div>
            <div className="orbit-chip chip-two">Institutions</div>
            <div className="orbit-chip chip-three">Communities</div>
          </div>
        </section>

        {/* RESOURCES */}

        <section className="section resources-section" id="resources">
          <div className="section-kicker">07 — OPEN & ACCOUNTABLE</div>

          <div className="section-heading">
            <div>
              <h2>
                Information that
                <br />
                <span>builds confidence.</span>
              </h2>
            </div>

            <p>
              Important institutional documents can be made available
              here as the Foundation publishes and approves them.
            </p>
          </div>

          <div className="resource-grid">
            <Resource
              icon={<FileText />}
              title="Annual reports"
              text="Year-wise activity and institutional reports."
            />

            <Resource
              icon={<FileText />}
              title="Audited financial statements"
              text="Audited accounts and financial disclosures."
            />

            <Resource
              icon={<ShieldCheck />}
              title="Statutory documents"
              text="Registration certificates and compliance records."
            />
          </div>

          <div className="resource-alert">
            <span className="alert-icon">
              <FileText size={18} />
            </span>

            <div>
              <b>Document library is ready for updates</b>
              <p>
                No annual reports, audited statements or downloadable
                certificates were included in the supplied profile.
                Approved files can be added to this section.
              </p>
            </div>

            <button onClick={() => go('contact')}>
              Submit documents <ArrowUpRight size={15} />
            </button>
          </div>
        </section>

        {/* DONATIONS */}

        <section className="donate-section" id="donate">
          <div className="donate-left">
            <div className="section-kicker light">
              08 — MAKE A DIFFERENCE
            </div>

            <h2>
              Your support can
              <br />
              help build <em>self-reliant lives.</em>
            </h2>

            <p>
              Every contribution can help strengthen access to education,
              healthcare, livelihoods and community support. For now,
              donations can be made through the Foundation’s bank account.
            </p>

            <div className="donate-stamp">
              <HeartHandshake size={22} />
              <span>
                Give with purpose.
                <br />
                <b>Grow possibility.</b>
              </span>
            </div>
          </div>

          <div className="bank-card">
            <div className="bank-card-top">
              <div>
                <small>SUPPORT THE FOUNDATION</small>
                <h3>Bank transfer details</h3>
              </div>
              <span className="bank-symbol">VTGF</span>
            </div>

            {bank.map(x => (
              <div className="bank-row" key={x.label}>
                <span>{x.label}</span>
                <b>{x.value}</b>
              </div>
            ))}

            <button className="copy-button" onClick={copyBank}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied bank details' : 'Copy bank details'}
            </button>

            <p className="bank-disclaimer">
              Please contact the Foundation for a receipt and any
              donation-related documentation. Online payment gateway
              integration can be enabled separately after the Foundation
              provides its approved payment provider details.
            </p>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section contact-section" id="contact">
          <div className="section-kicker">09 — LET’S CONNECT</div>

          <div className="contact-grid">
            <div className="contact-intro">
              <h2>
                Let’s make
                <br />
                <span>good things happen.</span>
              </h2>

              <p>
                Have a question, partnership idea or want to support
                our work? We would be glad to hear from you.
              </p>

              <div className="contact-detail">
                <span><Mail size={18} /></span>
                <div>
                  <small>EMAIL</small>
                  <a href="mailto:vtgfoundation2019@gmail.com">
                    vtgfoundation2019@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span><Phone size={18} /></span>
                <div>
                  <small>CALL US</small>
                  <a href="tel:+919497426666">+91 94974 26666</a>
                </div>
              </div>

              <div className="contact-detail">
                <span><MapPin size={18} /></span>
                <div>
                  <small>REGISTERED OFFICE</small>
                  <p>
                    294 Thumparambil, Thrithala,
                    <br />
                    Palakkad, Kerala – 679534, India
                  </p>
                </div>
              </div>

              <div className="social-links">
                <a
                  href="mailto:vtgfoundation2019@gmail.com"
                  aria-label="Email"
                >
                  <Mail />
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook />
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
              </div>

              <small className="social-note">
                Official social media profile URLs can be updated by
                the Foundation.
              </small>
            </div>

            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-heading">
                <span>CONTACT FORM</span>
                <h3>Send us a message.</h3>
                <p>Fields marked with * are required.</p>
              </div>

              <div className="form-row">
                <label>
                  Your name *
                  <input
                    required
                    value={form.name}
                    onChange={e =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Full name"
                  />
                </label>

                <label>
                  Email address *
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Phone number
                  <input
                    value={form.phone}
                    onChange={e =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="Optional"
                  />
                </label>

                <label>
                  Enquiry type
                  <select
                    value={form.subject}
                    onChange={e =>
                      setForm({ ...form, subject: e.target.value })
                    }
                  >
                    <option>General enquiry</option>
                    <option>CSR partnership</option>
                    <option>Institutional collaboration</option>
                    <option>Volunteering</option>
                    <option>Donation support</option>
                    <option>Media enquiry</option>
                  </select>
                </label>
              </div>

              <label>
                Your message *
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us how we can help..."
                />
              </label>

              <button
                className="btn btn-dark submit-btn"
                type="submit"
              >
                Send enquiry <Send size={16} />
              </button>

              {sent && (
                <p className="form-hint">
                  Your email application should open with the enquiry
                  details. Please send it to complete your message.
                </p>
              )}

              <p className="form-hint">
                This form uses your email application to send the enquiry.
                A server-backed form can be connected before launch.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <img src="/images/brochure-img-1.png" alt="VTGF emblem" />
            <span>
              <b>VAYAM TRITHALA</b>
              <strong>GLOBAL FOUNDATION</strong>
              <small>EMPOWERMENT OVER DEPENDENCY</small>
            </span>
          </a>

          <p>
            Empowering people. Strengthening communities.
            <br />
            Building a more self-reliant tomorrow.
          </p>

          <button onClick={() => go('top')}>
            Back to top <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Vayam Trithala Global Foundation.
            All rights reserved.
          </span>

          <span>
            Section 8 Company · CIN U85300KL2019NPL056634
          </span>

          <span>
            Made for impact <HeartHandshake size={13} />
          </span>
        </div>
      </footer>

      {/* PROJECT MODAL */}

      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="project-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X />
            </button>

            <img src={selected.image} alt={selected.title} />

            <div className="modal-content">
              <small>
                {selected.category.toUpperCase()} ·
                {' '}{selected.tag.toUpperCase()}
              </small>

              <h2>{selected.title}</h2>
              <p>{selected.desc}</p>

              <p className="modal-note">
                For programme-specific updates, verified outcomes and
                participation details, please contact the Foundation.
              </p>

              <button
                className="btn btn-dark"
                onClick={() => {
                  setSelected(null);
                  go('contact');
                }}
              >
                Enquire about this programme <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING CONTACT BUTTON */}

      <button
        className="floating-contact"
        onClick={() => go('contact')}
        aria-label="Contact foundation"
      >
        <Mail size={19} />
      </button>
    </>
  );
}

function Compliance({
  label,
  value,
  pending = false
}: {
  label: string;
  value: string;
  pending?: boolean;
}) {
  return (
    <div className="compliance-item">
      <span>{label}</span>
      <b>{value}</b>
      {pending && <small>DETAILS AWAITED</small>}
    </div>
  );
}

function Resource({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="resource-card">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <small>
        READY FOR UPLOAD <ArrowUpRight size={13} />
      </small>
    </article>
  );
}

function CalendarIcon() {
  return <span className="calendar-icon">2019</span>;
}

export default App;
