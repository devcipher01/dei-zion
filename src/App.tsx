import {
  BookOpen,
  GraduationCap,
  MessageSquare,
  Landmark,
  Sparkles,
  Briefcase,
  Phone,
  Mail,
  Check,
  Megaphone,
  Globe,
  ExternalLink,
} from "lucide-react";

const PHONE_DISPLAY = "0810 624 3620";
const PHONE_TEL = "+2348106243620";
const WHATSAPP = "https://wa.me/2348106243620";
const LOGO = "https://static.wixstatic.com/media/41b05f_33df16d0ded445b28f090b6bb8aed34e~mv2_d_1221_1518_s_2.jpg";
const HERO_PORTRAIT = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjW2kkGTrHXIVIlElyrFuX4g3fCmrgnIf79pk4yoKh9zOON-4Awyz8HpjcuxB9YUkqRSmdUbWLKZHDYWXt90TA6_TJZFYTANVlm4j6RWSboPvnP2xF3maPb82m-eB1ve5fqyt_v_YYsADFF33c5ZsSCYLR6InIlk3ATuXMhyphenhyphencPIj8QcrA/s1600/IMG-20251215-WA0006.jpg";
const EMAIL = "info.acheitsglobalincorporated@gmail.com";
const ADDRESS =
  "Abuja Bus Stop / Port Harcourt Express Road, Mgbirichi-Ohaji, Ohaji-Egbema LGA, Orlu Zone, Owerri-Imo, Eastern Nigeria.";

const NAV = [
  ["About", "#about"],
  ["Programs", "#programs"],
  ["Team", "#team"],
  ["News", "#news"],
  ["Contact", "#contact"],
] as const;

const PILLARS = [
  { title: "Academic Excellence", text: "Theological education grounded in Scripture.", icon: <Landmark className="pillar-icon" /> },
  { title: "Spirit-Filled Leadership", text: "Leaders formed for service in the Kingdom.", icon: <BookOpen className="pillar-icon" /> },
  { title: "Kingdom Impact", text: "Transforming lives, communities and nations.", icon: <Megaphone className="pillar-icon" /> },
  { title: "Global Partnership", text: "Working together across borders for the Gospel.", icon: <Globe className="pillar-icon" /> },
];

const BELIEFS = [
  "One ever-living God, Almighty YAHWEH, our Eternal Heavenly Father, Maker and Sustainer of all things.",
  "Lord Jesus Christ De Messiah Yahshua, the Only Begotten Son of God and Saviour of mankind, crucified, risen and returning again in glory.",
  "The Holy Spirit, the Promised Comforter and Guide, who sanctifies believers and empowers them for Christian service.",
  "The Holy Scriptures of the Old and New Testaments as the supreme, inspired Word of God and final source of faith and practice.",
  "Salvation through repentance, faith in Christ and His precious blood, and obedience to God's Holy Commandments.",
  "Prayer, divine healing and a life of consecration, holiness and service to God and humanity.",
  "The Second Coming of Christ, the resurrection of the dead and the New Jerusalem as the blessed hope of the Church.",
];

const PROGRAMS = [
  { title: "Theology / Divinity", text: "Ministerial theology, biblical doctrine and divinity for clergy and Kingdom servants.", icon: BookOpen },
  { title: "Religious Education", text: "Christian religious education and management for teachers and school leaders.", icon: GraduationCap },
  { title: "English & Communications", text: "Advanced Business English, communication and language proficiency programmes.", icon: MessageSquare },
  { title: "Biblical Archaeology", text: "Scripture in its world: research, excavation insight and biblical studies.", icon: Landmark },
  { title: "Metaphysical Sciences", text: "Focused study in metaphysical sciences for the discerning Kingdom scholar.", icon: Sparkles },
  { title: "Careers & Social Education", text: "Ministerial careers, business and social education for the serving laity.", icon: Briefcase },
];

const TEAM = [
  {
    name: "Rev. Prof. Cyprian Chris Jerusalem Okolie",
    title: "Chancellor & Bishop-Chaplain",
    bio: "Founder and President-Director. Ordained Bishop, erudite Biblical scholar and Professor of Christian Religious Education & Management with decades of seminary leadership.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhbHMH7wtt49WWflN4IaDCm7xhJJr9oRWTL-IQ3XCnz3gElEtrehknurzPzofkacCLtmqc2tVH0G1La6rF8SodsOTW9gARtp4Wmm6vFkFL2PUyAMTV3QJZ-hns-FVyuuAnYBxt_z7lKQcXCgclyWnJJh4qugTRb-ta4AGFrfdrIyVNWpa97GxjnMy_r/w480-h640/IMG_20180904_101848.jpg",
  },
  {
    name: "Rev. Prof. Joseph Uchendu Nnochori",
    title: "Director of Academic Affairs",
    bio: "Chief Educational Director and external Principal Lecturer, accredited academic director with the Continental Universities Agency, Owerri.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhOKLzzfjgYbHcoP1I8hHC-LF4X2gqTHQerf1_Wbp3qiM73Ie5tZ8k01BUVZ4v2BiIFNtw8ySricHHp_ft3nlNJQs_2dha053EtMYDZT-FG8Wb_s_Z-zvl6jN9kIFpI47jC09LzDN2YObKHgLJS7LY0rqqp0ZkqxxzYGchexBadslG5ZoO5rsep3i2U/w480-h640/IMG_20221118_133126_938.jpg",
  },
  {
    name: "Prof. Ben Agu",
    title: "Executive Educational Director",
    bio: "Executive Educational Director and National Co-ordinator; President and Founder of Ben-Gray University of Science and Arts, Owerri-Imo.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhd40qmmNZwlYiqpOfT0K_FQpckpRt6WSJqWajS1JHIerUlaLuZnRRb9LYw66e_8zqe8wQ5XYocT9O3cNAXyuCQVyRzEH_F8faWXdRj1KzRwtvvSFBdb9V4JMo6MXTTjcdoBwGZ--N6js6X6GOBThC8hXDsGf5f9S5si6hxpHZ5vXJbRwEXTBteV6-S/w480-h640/IMG_20230406_131557_560.jpg",
  },
  {
    name: "Rev. Pastor Matthias Lordson Ibekwe",
    title: "Deputy Registrar",
    bio: "Deputy Registrar and Imo State Co-ordinator; Senior Pastor with the Church of God in Christ International, Owerri-Imo.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikQFYLYRIqQlpnDWOn3KaRgikTFV9gMApSqtSr25NiLvhPCYI_THFb2bSpA3QNJG2mNBX3-tc4APN6maiQUDN4TYuVyu2Kv9jOLS03Oxk8sVoju9uae3ufYjyROIm1_dkKmWWxBXuh6CD8P8-wJmgh7_JWhKxIxE0F3RpuzqFiqXaqEfQYs-oTDWoe/w360-h640/IMG-20230110-WA0000.jpg",
  },
  {
    name: "Engr. Elder Promise Chinweoke Onyebuchi",
    title: "Acting Registrar & National Secretary",
    bio: "General Secretary and Acting Registrar; founder of the Achievers Group of Schools, Obinze, Owerri-Imo.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfpelLSV_i8h5ywQtX02sU5nj7HTOdp05EXAiws_YGe2nSM1GxJkWPtpCjYSCARocLNk43cET1alRfI3v9WRczimuOoUCjUkzQ3kdmFISP5LjcHRzGUWlsVsQdJG-ND9uv_eOUVTwzJK7IekF96BhOEiixRpfBVDdEQIk6WygB89eMWlmckEsnRoE4/w480-h640/IMG_20221212_165209_691.jpg",
  },
  {
    name: "Eze Dr. Michael Ebighi",
    title: "Chairman, Board of Regents",
    bio: "Royal father and community monarch; Chairman of the Executive Advisory Committees of the education group.",
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxsKuzjv4cOX445TEbcSF7al6P1HXkcQF94tDQiJsvPMu3ULmFT4vqaOVBq3rVuAodi0Ud1KsJR1lj-4fTbFznzhuL1YfSl6waxG2Efc22CndAnbEWRCJRHjRSAfwrkPkert8HA9k5YJPxwDy872HNiH4g6hcE7W_2k0uG6r9zKkj8Tyuu-5qLvwic/w480-h640/IMG-20221214-WA0001.jpg",
  },
];

const NEWS = [
  {
    date: "November 2026",
    title: "Apostle (Dr) Norbeth Chioma Imala receives double honours",
    text: "Rhema City Institute and Theological Seminary awarded Apostle (Dr) Norbeth Chioma Imala a Doctor of Divinity (Honoris Causa) doctoral degree alongside a Master's Certificate of Honour and Appreciation for services to God and humanity.",
    href: "https://rhemacity-institute-seminary.blogspot.com/2026/11/you-are-highly-honoured-and-nobly.html",
  },
  {
    date: "November 2026",
    title: "The seminary shares upgraded working tools for current ministry",
    text: "A recent Dei-Zion Kingdom Seminary update presents new working tools and resources designed to support the seminary's educational and Kingdom service work.",
    href: "https://dei-zionuseminary.blogspot.com/2026/11/behold-our-upgraded-working-tools.html",
  },
  {
    date: "April 2023",
    title: "ACHEITS Global Commission Incorporated welcomed to the network",
    text: "Associated Christian Higher Education Institutes and Theological Seminaries Incorporated (ACHEITS) was received as an accreditation and educational network body serving Christian seminaries across Africa and beyond.",
    href: "https://dei-zionseminary.blogspot.com/2023/04/welcome-to-asociated-christian-higher.html",
  },
  {
    date: "January 2023",
    title: "New Year festivity at Mount Zion with the Chancellor",
    text: "Students, clergy and associates joined Rev. Prof. Cyprian Chris Jerusalem Okolie for the festive New Year gathering and thanksgiving at Dei-Zion Kingdom University Seminary.",
    href: "https://dei-zionuseminary.blogspot.com/2023/01/todays-festive-day-of-happy-prosperous.html",
  },
  {
    date: "September 2020",
    title: "Welcome to Zion: new academic year goodwill message",
    text: "The Chancellor welcomed students and friends to a new academic year at Zion, sharing a message of goodwill, spiritual fellowship and continued learning.",
    href: "https://deizionkingdom.wixsite.com/dei-zionuseminary/post/welcome-to-zion-in-glory-at-dei-zion-kingdom-university-seminary-new-academic-year-goodwill-message",
  },
];

const CHANNELS = [
  { label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, icon: Phone, external: false },
  { label: "WhatsApp", value: PHONE_DISPLAY, href: WHATSAPP, icon: MessageSquare, external: true },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, external: false },
];

export default function App() {
  return (
    <>
      <header className="top">
        <a className="brand" href="#home">
          <img
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCFXC2j6IEoa-9vjesk22_m7fn8TojJLVGOuMw0uqb04fStSukEdgYqZY1hjMfrJQxwP2HF5jWNAl_4BgMzWoRf-ZV9RqIBLqwAXwkmTCEE3F7wYkaQCS6ZF4h4wHtCQ/s113/IMG_20180902_141917.jpg"
            alt="Dei-Zion Kingdom crest"
            width="44"
            height="44"
          />
          <span>Dei-Zion Kingdom University Seminary</span>
        </a>
        <nav aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        {/* ---------- HOME / HERO ---------- */}
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="honor">His Grace,</p>
            <h1>Bishop Prof. Amb.<br />Cyprian Chris Jerusalem Okolie</h1>
            <p className="degrees">PhD, DD, DHA, DDP, JP</p>
            <p className="role">
              Chief Executive Director and Chancellor<br />
              Dei-Zion Kingdom University Seminary Ltd<br />
              Dei-Zion Kingdom Education Group Int'l Inc.
            </p>
            <p className="tagline">
              Global Peace Ambassador and Kingdom Catalyst of Gospel Truths @ Zion In Glory Above
            </p>
            <div className="actions">
              <a className="btn primary" href="#programs">Explore programs</a>
              <a className="btn" href="#contact">Apply now</a>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjLfbwClOrKCMJxf2X0WSqhseWhMkmH0Vl2AVYIwuNivafZiqDUwF5z6NmlizUhy66k9p_b4eSlKY9QqCoGpDHHfEX6kGVRVb0Uu06o4frl7kFhmP08d01N01MiO_z2v3b_tJbHHWBi583zl0guQSWQvzanRcUUKc4KtuoBcJLkAlaDgh3KTlF0W70s/w370-h640/prof%20cy.jpg"
              alt="His Grace Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie"
              width="370"
              height="640"
            />
          </figure>
        </section>

        <section className="band">
          <p>Equipping Kingdom Leaders &bull; Transforming Nations &bull; Advancing God's Kingdom</p>
        </section>

        {/* ---------- HOME: WELCOME FROM THE CHANCELLOR ---------- */}
        <section className="section" id="welcome">
          <div className="section-head">
            <span className="kicker">Shalom! Welcome to Zion In Glory Above</span>
            <h2>A welcome from the Chancellor</h2>
            <p>
              "All happiness, divine favour and blessedness, upliftment, protection, goodness and mercy from God the
              Father be unto you all; and the divine Spirit of light and glory, peace, love, eternal salvation,
              prosperity, progress and undefiled grace in Lord Christ De Messiah rest upon you now and forevermore.
              Amen."
            </p>
          </div>
          <div className="news-list" style={{ maxWidth: "680px" }}>
            <article className="news-item">
              <Megaphone aria-hidden="true" />
              <div>
                <h3>Join us at Zion</h3>
                <p>
                  Whoever you are and wherever you are joining us from, you are warmly welcome to the Lord's Kingdom
                  University Seminary &mdash; to God's Glory and Services to Mankind.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section className="about" id="about">
          <figure className="crest">
            <img
              src={LOGO}
              alt="Dei-Zion Kingdom University Seminary logo"
              width="320"
              height="320"
              loading="lazy"
            />
          </figure>
          <div className="about-text">
            <h2>About the Seminary</h2>
            <p className="motto">"To God's Glory and Services to Mankind"</p>
            <p>
              Dei-Zion Kingdom University Seminary Ltd &mdash; "De University of Heaven @ Zion" &mdash; is part of the
              Dei-Zion Kingdom Education Group Int'l Inc., a duly incorporated education group serving students,
              clergy and the working laity in Nigeria and worldwide. Founded and led by His Grace Bishop Prof. Amb.
              Cyprian Chris Jerusalem Okolie, it exists for Kingdom education for global transformation, raising
              distinguished Kingdom servants by His grace.
            </p>
            <p>
              Training is delivered by seasoned, qualified Christian scholars and professors, with a skilful blend of
              theory and practice &mdash; thorough, effective and easy to understand &mdash; offered both online and
              offline.
            </p>
            <p className="crest-line">Global Kingdom Education in Glory Without Borders</p>
          </div>
        </section>

        <div className="mv-grid">
          <div className="mv-card">
            <Landmark aria-hidden="true" />
            <h3>Our Mission</h3>
            <p>
              To train, nurture and equip God's Kingdom servants, ministerial candidates and Biblical scholars to
              serve God and humanity &mdash; and to make ready a people prepared unto the Lord.
            </p>
          </div>
          <div className="mv-card">
            <Sparkles aria-hidden="true" />
            <h3>Our Vision</h3>
            <p>
              A sacred Kingdom theatre of university education set in academics, divinity, missionary and social
              treasures, meeting the highest standards of the 21st century to God's glory.
            </p>
          </div>
          <div className="mv-card">
            <BookOpen aria-hidden="true" />
            <h3>Our Motto</h3>
            <p>
              "To God's Glory and Services to Mankind" &mdash; every program, lecture and certificate is offered in
              service to the Almighty and to humanity.
            </p>
          </div>
        </div>

        <section className="beliefs">
          <h2>What we believe</h2>
          <ul>
            {BELIEFS.map((b) => (
              <li key={b}><Check aria-hidden="true" /><span>{b}</span></li>
            ))}
          </ul>
        </section>

        {/* ---------- PILLARS ---------- */}
        <section className="pillars" id="pillars">
          <h2>What we stand for</h2>
          <ul>
            {PILLARS.map((p) => (
              <li key={p.title}>
                {p.icon}
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- PROGRAMS ---------- */}
        <section className="programs" id="programs">
          <div className="section-head">
            <span className="kicker">Departments &amp; Programs</span>
            <h2>Programs of study</h2>
            <p>
              Certified diplomas, higher graduate diplomas, certified advanced diplomas (Hons.) and university
              degrees across our course areas.
            </p>
          </div>
          <div className="prog-grid">
            {PROGRAMS.map((p) => (
              <article className="prog-card" key={p.title}>
                <p.icon aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="prog-level">Certificate &bull; Diploma &bull; Degree</span>
              </article>
            ))}
          </div>
          <p className="prog-note">
            <GraduationCap aria-hidden="true" />
            All programs are available online and offline, for clergy and the serving laity alike.
          </p>
        </section>

        {/* ---------- QUOTE ---------- */}
        <section className="quote">
          <figure className="quote-card">
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUiS0SwsP9mdG_GJvjQ6bMCnZUlO08HFDdw46pHYA1nNf_RQwWUX_tTpPcHLg9ttiguTPHMahoYu5QC3tdGrjEqqvZk6dBZKYy2tU_MkhPFTaPl_6VNCDic5Igwz_Co8g9u41VznJZ6qnsH1VgMgZVLlh48FE45-HLIjT80J_zxI_OYq8bcmKSnloo/w462-h640/IMG-20220829-WA0002.jpg"
              alt="Chancellor's honour: Professor of Christian Religious Education & Management"
              width="462"
              height="640"
              loading="lazy"
            />
          </figure>
          <blockquote>
            <p>God will meet you at the point of your needs.</p>
          </blockquote>
        </section>

        {/* ---------- TEAM ---------- */}
        <section className="team" id="team">
          <div className="section-head">
            <span className="kicker">Staff &amp; Scholars</span>
            <h2>Meet our team</h2>
            <p>A formidable team of global educationists, academic directors and reputable educational administrators.</p>
          </div>
          <div className="team-grid">
            {TEAM.map((t) => (
              <article className="team-card" key={t.name}>
                <img src={t.img} alt={`Portrait of ${t.name}`} loading="lazy" />
                <div className="team-body">
                  <h3>{t.name}</h3>
                  <span className="team-title">{t.title}</span>
                  <p>{t.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- NEWS ---------- */}
        <section className="news" id="news">
          <div className="news-inner">
            <h2>Kingdom News</h2>
            <div className="news-list">
              {NEWS.map((n) => (
                <article className="news-item" key={n.title}>
                  <Megaphone aria-hidden="true" />
                  <div>
                    <time>{n.date}</time>
                    <h3><a href={n.href} target="_blank" rel="noopener">{n.title} <ExternalLink aria-hidden="true" /></a></h3>
                    <p>{n.text}</p>
                    <a className="news-link" href={n.href} target="_blank" rel="noopener">Read the original post <ExternalLink aria-hidden="true" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- WELCOME TO ZION ---------- */}
        <section className="zion" id="zion">
          <div className="zion-text">
            <h2>Welcome to Zion</h2>
            <p>
              Shalom forever. Whoever you are and wherever you are joining us from, you are welcome here at the
              University of Heaven @ Zion.
            </p>
            <blockquote>
              "Treasureland of superfine academics, excellent achievements and sacred services in glory."
            </blockquote>
          </div>
          <figure className="zion-art">
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiL-E9hdkF75XNAKBpfmL4DMfGHZlBWHPIE7PtqvxwHNwCLeNE4vwSru4lUvd-KrtNw0HfM7xsQ3pLbAADkx_LtK-nCBkhtbqhgzjeB0iMhzEs3cSnwg7349Mu-z8lg53-ySixbLouLQDby5f3kLUvzFwp-vQ6G6gAJCjoOrQ6SvBUTfa87jMvhL3Nt/w640-h357/heaven%202%20(1).jpg"
              alt="Welcome to the city of Zion in glory above"
              width="960"
              height="535"
              loading="lazy"
            />
          </figure>
        </section>

        {/* ---------- APPLY + CONTACT ---------- */}
        <section className="contact" id="contact">
          <div className="contact-inner">
            <span className="kicker">Admission! Admission!! Admission!!!</span>
            <h2>Apply &amp; Contact</h2>
            <p>
              Ready to climb higher in academics, ministry and careers? Request free details and get registered
              today &mdash; the effort is short, and the benefits last a lifetime.
            </p>

            <ul className="contact-steps">
              <li>
                <span className="n">1</span>
                <h3>Enquire</h3>
                <p>Call, WhatsApp or email us for free details about your chosen program.</p>
              </li>
              <li>
                <span className="n">2</span>
                <h3>Register</h3>
                <p>Choose your course and level &mdash; online or offline &mdash; and complete your registration.</p>
              </li>
              <li>
                <span className="n">3</span>
                <h3>Study &amp; Graduate</h3>
                <p>Learn from erudite Kingdom scholars and earn your recognised certificate or degree.</p>
              </li>
            </ul>

            <div className="contact-channels">
              {CHANNELS.map((c) => (
                <a
                  className="channel"
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener" : undefined}
                >
                  <c.icon aria-hidden="true" />
                  <span className="label">{c.label}</span>
                  <span className="value">{c.value}</span>
                </a>
              ))}
            </div>

            <p className="address">{ADDRESS}</p>

            <p className="phone"><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
            <div className="actions contact-actions">
              <a className="btn primary" href={`tel:${PHONE_TEL}`}>Call now</a>
              <a className="btn" href={WHATSAPP} target="_blank" rel="noopener">Chat on WhatsApp</a>
              <a className="btn" href={`mailto:${EMAIL}`}>Email us</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>Dei-Zion Kingdom University Seminary Ltd &nbsp;|&nbsp; Dei-Zion Kingdom Education Group Int'l Inc.</p>
        <p>Phone: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
        <p className="small">To God's Glory and Services to Mankind</p>
      </footer>
    </>
  );
}
