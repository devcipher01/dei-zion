import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  GraduationCap,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  ADDRESS,
  EMAIL_ADDRESSES,
  FAITH_ARTICLES,
  INSTITUTIONAL_SITES,
  KINGDOM_COMMITMENTS,
  LEVELS,
  MOTTO,
  PHONE,
  PROGRAMS,
  SACRED_CONFESSION,
  TEAM,
  THEME,
  WHATSAPP_NUMBERS,
} from "./siteContent";
import logoUrl from "./logo.png";
import sealUrl from "./seal.png";
import chancellorUrl from "./prof cyprian2.jpeg";
import chancellorAcademicUrl from "./prof cyprian acedemic1.png";
import chancellorTeamAcademicUrl from "./prof cyprian academic3.jpeg";
import cacCertificateUrl from "./cac-cert.png";
import internationalAccreditationUrl from "./certificate_of_international accreditation.png";
import diplomaticStatusUrl from "./global_kingdom_education_diplomatic_status certificate.png";
import recognitionNoticeUrl from "./official public announcement and recognition notice.png";
import {
  BLOG_SOURCES,
  DOCUMENT_UPDATES_SOURCE,
  loadBlogPosts,
  loadLatestBlogPosts,
  type BlogPost,
} from "./blogFeeds";

const LOGO = logoUrl;

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NavigationLinks() {
  return (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About Us</NavLink>
      <NavLink to="/programs">Programs</NavLink>
      <NavLink to="/bodies">Educational Bodies</NavLink>
      <NavLink to="/team">Educational Team</NavLink>
      <NavLink to="/accreditation">Approval &amp; Accreditation</NavLink>
      <NavLink to="/news">News &amp; Blogs</NavLink>
      <NavLink to="/creed">Creed</NavLink>
      <NavLink className="nav-apply" to="/apply">Apply Now</NavLink>
    </>
  );
}

function SiteLayout() {
  const { pathname } = useLocation();
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const pageTitles: Record<string, string> = {
    "/": "Home",
    "/about": "About Us",
    "/programs": "Programs",
    "/bodies": "Educational Bodies",
    "/team": "Educational Team",
    "/accreditation": "Approval & Accreditation",
    "/news": "News & Blogs",
    "/creed": "Articles of Faith",
    "/apply": "Apply Now",
  };
  const pageName = pageTitles[pathname] ?? "Page Not Found";

  useEffect(() => {
    document.title =
      pageName === "Home"
        ? "Dei-Zion Kingdom University Seminary"
        : `${pageName} | Dei-Zion Kingdom University Seminary`;
  }, [pageName]);

  useEffect(() => {
    function closeMenuOnOutsidePointer(event: PointerEvent) {
      const menu = mobileMenuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    document.addEventListener("pointerdown", closeMenuOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeMenuOnOutsidePointer);
  }, []);

  return (
    <>
      <ScrollToTop />
      <header className="top">
        <Link className="brand" to="/">
          <img src={LOGO} alt="Dei-Zion Kingdom Seminary crest" width="44" height="44" />
          <span>Dei-Zion Kingdom University Seminary</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <details
          ref={mobileMenuRef}
          className="mobile-menu"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              event.currentTarget.open = false;
            }
          }}
        >
          <summary aria-label="Open site navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            <NavigationLinks />
          </nav>
        </details>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/bodies" element={<BodiesPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/accreditation" element={<AccreditationPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/creed" element={<CreedPage />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer>
        <p>Dei-Zion Kingdom University Seminary Ltd</p>
        <p>Phone: <a href={`tel:${PHONE}`}>{PHONE}</a></p>
        <p className="small">{MOTTO}</p>
      </footer>
    </>
  );
}

function PageIntro({ kicker, title, children }: {
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      <span className="kicker">{kicker}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero institution-hero" id="home">
        <div className="hero-text">
          <p className="honor">Welcome to</p>
          <h1>DEI-ZION KINGDOM UNIVERSITY SEMINARY LTD</h1>
          <p className="degrees">De University Of Heaven @ Zion</p>
          <p className="tagline">{THEME}</p>
          <p className="home-motto"><strong>Our Motto:</strong> {MOTTO}</p>
          <div className="actions">
            <Link className="btn primary" to="/programs">Explore Programs</Link>
            <Link className="btn" to="/apply">Apply Now</Link>
          </div>
        </div>
      </section>

      <section className="admissions-banner" aria-label="Admissions announcement">
        <p>2027 / 2028 — Applications Now Open</p>
        <Link className="btn primary" to="/apply">Enquire Now</Link>
      </section>

      <section className="section home-overview">
        <div className="section-head">
          <span className="kicker">Kingdom education</span>
          <h2>Education for clergy and the working laity</h2>
          <p>
            Dei-Zion Kingdom University Seminary provides Christian, theological and
            ministerial education for students, clergy and the working laity. Its
            educational approach combines theory and practice, with learning offered
            online and offline.
          </p>
        </div>
        <div className="actions centered-actions">
          <Link className="text-link" to="/about">Learn about the Seminary <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="founder-section">
        <div className="founder-copy">
          <span className="kicker">Founder / President-Director &amp; Chancellor</span>
          <h2>His Grace, Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie</h2>
          <p className="degrees">PhD, DD, DHA, D.Hum., Th.D., DDP, JP</p>
          <p>
            Global Peace Ambassador &amp; Kingdom Catalyst of Gospel Truths @ Zion In Glory Above.
          </p>
          <Link className="text-link" to="/team">Meet the educational team <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="founder-images">
          <img
            className="founder-photo"
            src={chancellorUrl}
            alt="Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie"
            width="720"
            height="1280"
          />
          <img
            className="founder-academic-photo"
            src={chancellorAcademicUrl}
            alt="Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie in academic regalia"
            loading="lazy"
          />
        </div>
      </section>

      <section className="mv-grid home-values">
        <article className="mv-card">
          <BookOpen aria-hidden="true" />
          <h3>Our Vision</h3>
          <p>
            A sacred Kingdom theatre of university education in academics, divinity,
            missionary and social studies, pursuing high standards to God's glory.
          </p>
          <Link className="text-link" to="/about#vision">Read our vision <ArrowRight aria-hidden="true" /></Link>
        </article>
        <article className="mv-card">
          <GraduationCap aria-hidden="true" />
          <h3>Our Mission</h3>
          <p>
            To train, nurture and equip God's Kingdom servants, ministerial candidates
            and Biblical scholars to serve God and humanity.
          </p>
          <Link className="text-link" to="/about#mission">Read our mission <ArrowRight aria-hidden="true" /></Link>
        </article>
      </section>

      <section className="programs home-programs">
        <div className="section-head">
          <span className="kicker">Departments &amp; programs</span>
          <h2>Explore our programs</h2>
          <p>Study areas include theology, divinity, Christian education and ministry.</p>
        </div>
        <ProgramList limit={6} />
        <div className="actions centered-actions">
          <Link className="btn primary" to="/programs">View all programs and levels</Link>
        </div>
      </section>

      <section className="benediction-section">
        <div className="benediction-inner">
          <span className="kicker">From the Bishop &amp; Chancellor</span>
          <h2>BENEDICTION</h2>
          <p>
            All happiness, divine favour and blessedness, upliftment, protection,
            goodness and mercy from God the Father be unto you all; and the divine
            Spirit of light and glory, peace, love, eternal salvation, prosperity,
            progress and undefiled grace in Lord Christ De Messiah rest upon you now
            and forevermore. Amen.
          </p>
        </div>
      </section>

      <section className="news home-news">
        <div className="news-inner">
          <h2>Kingdom News</h2>
          <NewsList limit={3} />
          <div className="actions centered-actions">
            <Link className="text-link" to="/news">More news and blogs <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="home-creed">
        <div>
          <span className="kicker">Our Articles of Faith</span>
          <h2>Our Christian creed</h2>
          <p>
            Read the seminary's articles of faith, sacred confession and educational commitment.
          </p>
          <Link className="btn primary" to="/creed">Read the Creed</Link>
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="About the institution" title="About Us">
        Dei-Zion Kingdom University Seminary Ltd — “De University Of Heaven @ Zion” —
        serves students, clergy and the working laity in Nigeria and beyond.
      </PageIntro>
      <section className="content-section">
        <h2>Our background</h2>
        <p>
          Dei-Zion Kingdom University Seminary Ltd is part of the Dei-Zion Kingdom
          Education Group Int'l Inc. The seminary's stated purpose is to provide
          Kingdom education and prepare students for Christian, educational and
          ministerial service.
        </p>
        <p>
          The institution describes its teaching as a blend of theory and practice,
          delivered by Christian scholars and educators, with study available online
          and offline.
        </p>
        <p>
          Rhema City Institute &amp; Theological Seminary Ltd is a subsidiary institution
          established from Dei-Zion Kingdom University Seminary Ltd.
        </p>
      </section>
      <section className="content-section" id="vision">
        <h2>Our Vision</h2>
        <p>
          A sacred Kingdom theatre of university education in academics, divinity,
          missionary and social studies, meeting the standards of the 21st century
          to God's glory.
        </p>
      </section>
      <section className="content-section" id="mission">
        <h2>Our Mission</h2>
        <p>
          To train, nurture and equip God's Kingdom servants, ministerial candidates
          and Biblical scholars to serve God and humanity, and to make ready a people
          prepared unto the Lord.
        </p>
      </section>
      <section className="content-section focus-panel">
        <span className="kicker">Essential educational message to our noble scholars</span>
        <h2>Our Exciting Focus</h2>
        <p>
          Dei-Zion Kingdom University Seminary Ltd exists to glorify God through
          Christ-centred theological education, ministerial formation and servant
          leadership development.
        </p>
        <p>
          The Seminary is committed to equipping men and women with sound Biblical
          knowledge, spiritual maturity, academic competence and practical ministry
          skills, so that they may faithfully proclaim the Gospel of Lord Jesus Christ
          and serve the Church and society with excellence, integrity and compassion.
        </p>
        <p>
          The Seminary seeks to cultivate an environment where faith and learning are
          integrated, Biblical truth is upheld as the foundation of teaching, and
          students are prepared to become effective pastors, missionaries, teachers,
          counsellors, evangelists, church administrators and Christian leaders.
        </p>
        <p>
          Recognizing the changing needs of the Church and the world, the Seminary
          promotes responsible scholarship, lifelong learning, community engagement
          and Kingdom partnership. Through quality teaching, research, mentorship and
          practical ministry experience, it seeks to raise leaders who positively
          influence their churches, communities, nations and future generations.
        </p>
        <h3>Accordingly, the Seminary pursues these Kingdom purposes:</h3>
        <ul className="focus-list">
          <li>Provide sound Biblical and theological education rooted in the Holy Scriptures.</li>
          <li>Prepare spiritually mature and ethically responsible Christian leaders for ministry and service.</li>
          <li>Develop competent pastors, teachers, evangelists, missionaries, counsellors and church administrators.</li>
          <li>Promote excellence in theological scholarship, research and Christian leadership.</li>
          <li>Encourage evangelism, discipleship, missions and community transformation through the Gospel of Lord Jesus Christ De Messiah.</li>
          <li>Foster Christian character, servant leadership, integrity and accountability in life and ministry.</li>
          <li>Establish strategic academic partnerships that strengthen theological education while respecting the identity and governance of collaborating institutions.</li>
          <li>Contribute to the advancement of the Kingdom of God through faithful teaching, practical ministry and compassionate service to humanity.</li>
        </ul>
        <p className="focus-signature">
          His Grace, Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie, PhD, DD, DHA,
          Th.D., DDP, JP
        </p>
      </section>
      <section className="content-section theme-panel">
        <h2>Our Motto</h2>
        <p>{MOTTO}</p>
        <h2>Our Theme</h2>
        <p>{THEME}</p>
      </section>
    </div>
  );
}

function ProgramList({ limit }: { limit?: number }) {
  const shownPrograms = limit ? PROGRAMS.slice(0, limit) : PROGRAMS;

  return (
    <ul className="program-list">
      {shownPrograms.map((program) => (
        <li key={program}>
          <Check aria-hidden="true" />
          <span>{program}</span>
        </li>
      ))}
    </ul>
  );
}

function ProgramsPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="Departments & programs" title="Our Programs">
        Programs are intended for the Kingdom clergy and working laity. Contact the
        seminary to confirm current availability, entry requirements and study mode.
      </PageIntro>
      <section className="content-section">
        <h2>Areas of study</h2>
        <ProgramList />
      </section>
      <section className="content-section">
        <h2>Study levels listed by the institution</h2>
        <ul className="level-list">
          {LEVELS.map((level) => <li key={level}>{level}</li>)}
        </ul>
        <p className="content-note">
          Honorary degree awards are also mentioned in the institution-provided
          materials. Honorary awards are distinct from admission to a study program.
        </p>
      </section>
      <div className="actions">
        <Link className="btn primary" to="/apply">Ask about admission</Link>
      </div>
    </div>
  );
}

function BodiesPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="Institutional relationships" title="Our Educational Bodies">
        The names and relationships below reflect the information supplied for this
        website. Contact the relevant institution for current organizational details.
      </PageIntro>
      <section className="content-section body-card">
        <h2>Institution</h2>
        <p><strong>Dei-Zion Kingdom University Seminary Ltd</strong></p>
        <p>The educational institution featured on this website.</p>
      </section>
      <section className="content-section body-card">
        <h2>Subsidiary institution</h2>
        <p><strong>Rhema City Institute &amp; Theological Seminary Ltd</strong></p>
        <p>
          Rhema City Institute &amp; Theological Seminary Ltd is presented as a
          subsidiary institution born from Dei-Zion Kingdom University Seminary Ltd.
        </p>
      </section>
      <section className="content-section body-card">
        <h2>Education groups and networks named in the supplied materials</h2>
        <ul>
          <li>Dei-Zion Kingdom Education Group Int'l Inc.</li>
          <li>Dei-Zion Kingdom Incorporated Universities Education Group Network Int'l Ltd</li>
          <li>Dei-Zion Kingdom Associated Institutes and University Seminaries Group Ltd</li>
          <li>Dei-Zion Kingdom Institute and International Seminary Ltd</li>
          <li>Dei-Zion Kingdom Global Academy and Bishopric University Seminary Ltd</li>
          <li>Dei-Zion Kingdom of God Treasureland Seminary and Ministry Commission Int'l Ltd</li>
          <li>Rhema-City Education Commission Consults Int'l Ltd</li>
          <li>ACHEITS Global Commission Inc.</li>
        </ul>
        <p className="content-note">
          This list preserves the names provided for the site; it does not assert a
          particular legal, ownership or accreditation status for each organization.
        </p>
      </section>
    </div>
  );
}

function TeamPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="Pioneers and leadership" title="Our Educational Team">
        Updated team information supplied for the current website.
      </PageIntro>
      <section className="team-grid updated-team">
        {TEAM.map((member) => (
          <article className="team-card updated-team-card" key={member.name}>
            {(member.image || member.name.startsWith("His Grace")) && (
              <img
                src={
                  member.name.startsWith("His Grace")
                    ? chancellorTeamAcademicUrl
                    : member.image
                }
                alt={member.name}
                loading="lazy"
              />
            )}
            <div className="team-body">
              <h2>{member.name}</h2>
              {member.credentials && <p className="credentials">{member.credentials}</p>}
              <span className="team-title">{member.title}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function DocumentUpdates() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    loadBlogPosts(DOCUMENT_UPDATES_SOURCE).then((latestPosts) => {
      if (!active) return;
      setPosts(latestPosts);
      setLoading(false);
    }).catch((reason: unknown) => {
      if (!active) return;
      setError(reason instanceof Error
        ? reason.message
        : "Unable to load document updates.");
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  return (
    <section className="document-updates" aria-labelledby="document-updates-title">
      <h3 id="document-updates-title">Latest document updates</h3>
      <p>Recent notices and document updates from the institution’s document blog.</p>
      {loading && <p className="feed-status" role="status">Loading document updates...</p>}
      {!loading && error && (
        <div className="feed-error" role="status">
          <p>Document updates are temporarily unavailable. {error}</p>
          <button
            className="feed-retry"
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
          >
            Retry
          </button>
          <p>
            <a href={DOCUMENT_UPDATES_SOURCE.url} target="_blank" rel="noopener noreferrer">
              Visit the document updates blog
            </a>
          </p>
        </div>
      )}
      {!loading && !error && posts.length === 0 && (
        <p className="feed-status">There are no document updates available right now.</p>
      )}
      {!loading && posts.length > 0 && (
        <div className="news-list">
          {posts.map((post) => (
            <article className="news-item blog-post" key={post.id}>
              {post.image
                ? <img className="blog-post-image" src={post.image} alt="" loading="lazy" />
                : <MessageSquare aria-hidden="true" />}
              <div className="blog-post-content">
                <time dateTime={post.published}>
                  {new Intl.DateTimeFormat(undefined, { dateStyle: "long" })
                    .format(new Date(post.published))}
                </time>
                <h4>
                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    {post.title} <ExternalLink aria-hidden="true" />
                  </a>
                </h4>
                <p>{post.summary || "Open the post to view its document update."}</p>
                <a className="news-link" href={post.url} target="_blank" rel="noopener noreferrer">
                  View document update <ExternalLink aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function AccreditationPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="Recognition and affiliations" title="Approval & Accreditation">
        Information on this page is based on materials supplied by the institution.
      </PageIntro>
      <section className="content-section recognition-panel">
        <img className="accreditation-seal" src={sealUrl} alt="Dei-Zion Kingdom official seal" />
        <h2>Institution-provided recognition statement</h2>
        <p>
          The supplied materials describe the institution's certified diplomas,
          advanced diplomas, postgraduate diplomas and seminary degrees as “globally
          recognized and accepted.”
        </p>
      </section>
      <section className="content-section">
        <h2>Educational network</h2>
        <p>
          The supplied materials identify ACHEITS Global Commission Inc. as an
          accreditation and educational network body serving Christian seminaries.
        </p>
      </section>
      <section className="content-section certificate-section">
        <h2>Institution-provided documents</h2>
        <p>
          The following documents were supplied by the institution. Select an image
          to view it at full size. Their contents and issuing authorities have not
          been independently verified by this website.
        </p>
        <div className="certificate-grid">
          <figure className="certificate-card">
            <a href={cacCertificateUrl} target="_blank" rel="noopener noreferrer">
              <img src={cacCertificateUrl} alt="Supplied Certificate of Incorporation document" loading="lazy" />
            </a>
            <figcaption>Corporate Affairs Commission Certificate of Incorporation</figcaption>
            <p>Company registration document; incorporation is distinct from educational accreditation.</p>
          </figure>
          <figure className="certificate-card">
            <a href={internationalAccreditationUrl} target="_blank" rel="noopener noreferrer">
              <img src={internationalAccreditationUrl} alt="Supplied international accreditation, affiliation and partnership certificate" loading="lazy" />
            </a>
            <figcaption>International accreditation, affiliation &amp; partnership certificate</figcaption>
          </figure>
          <figure className="certificate-card">
            <a href={diplomaticStatusUrl} target="_blank" rel="noopener noreferrer">
              <img src={diplomaticStatusUrl} alt="Supplied global education diplomatic status and related certificates" loading="lazy" />
            </a>
            <figcaption>Global education diplomatic status and related certificates</figcaption>
          </figure>
          <figure className="certificate-card">
            <a href={recognitionNoticeUrl} target="_blank" rel="noopener noreferrer">
              <img src={recognitionNoticeUrl} alt="Supplied public announcement and recognition notice" loading="lazy" />
            </a>
            <figcaption>Public announcement &amp; recognition notice</figcaption>
            <p>
              The supplied notice lists an approval date of June 8, 2022 and a
              reserved-until date of August 7, 2022. Request current records.
            </p>
          </figure>
        </div>
        <DocumentUpdates />
      </section>
    </div>
  );
}

function useLatestBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);

    loadLatestBlogPosts().then((result) => {
      if (!active) return;
      setPosts(result.posts);
      setErrors(result.errors);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  return {
    posts,
    errors,
    loading,
    refresh: () => setRefreshKey((key) => key + 1),
  };
}

function NewsList({ limit }: { limit?: number }) {
  const { posts, errors, loading, refresh } = useLatestBlogPosts();
  const shownPosts = limit ? posts.slice(0, limit) : posts;

  return (
    <>
      {loading && <p className="feed-status" role="status">Loading latest blog posts...</p>}
      {!loading && errors.length > 0 && posts.length > 0 && (
        <div className="feed-error" role="status">
          <p>Some blogs are temporarily unavailable. Showing posts from available blogs.</p>
          <button className="feed-retry" type="button" onClick={refresh}>Retry</button>
        </div>
      )}
      {!loading && shownPosts.length === 0 && errors.length === 0 && (
        <p className="feed-status">No blog posts are available right now.</p>
      )}
      {shownPosts.length > 0 && (
        <div className="news-list">
          {shownPosts.map((post) => (
            <article className="news-item blog-post" key={post.id}>
              {post.image
                ? <img className="blog-post-image" src={post.image} alt="" loading="lazy" />
                : <MessageSquare aria-hidden="true" />}
              <div className="blog-post-content">
                <span className="blog-source">{post.source}</span>
                <time dateTime={post.published}>
                  {new Intl.DateTimeFormat(undefined, { dateStyle: "long" })
                    .format(new Date(post.published))}
                </time>
                <h3>
                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    {post.title} <ExternalLink aria-hidden="true" />
                  </a>
                </h3>
                <p>{post.summary || "Open the blog to read this post."}</p>
                <a className="news-link" href={post.url} target="_blank" rel="noopener noreferrer">
                  Read the original post <ExternalLink aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
      {!loading && posts.length === 0 && errors.length > 0 && (
        <div className="feed-error" role="status">
          <p>The blog feeds are temporarily unavailable. You can retry or visit a blog directly.</p>
          <button className="feed-retry" type="button" onClick={refresh}>Retry</button>
          <ul className="feed-source-links">
            {BLOG_SOURCES.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  Visit {source.name} <ExternalLink aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function NewsPage() {
  return (
    <div className="page-shell">
      <PageIntro kicker="Updates and publications" title="News & Blogs">
        Latest posts from the Dei-Zion blogs, ordered newest first. Select a post to
        read the full article on its original blog.
      </PageIntro>
      <section className="admission-news-banner" aria-label="Admission announcement">
        <div>
          <span className="kicker">Admission publication</span>
          <h2>Admission! Admission!! Admission!!!</h2>
          <p>Applications for 2027 / 2028 are open. Learn how to begin your inquiry.</p>
        </div>
        <Link className="btn primary" to="/apply">View Admission Details</Link>
      </section>
      <section className="content-section">
        <NewsList />
      </section>
      <section className="content-section">
        <h2>Other websites and blogs</h2>
        <p>Additional websites supplied by the institution:</p>
        <ul className="site-links">
          {INSTITUTIONAL_SITES.map((site) => (
            <li key={site.href}>
              <a href={site.href} target="_blank" rel="noopener noreferrer">
                {site.label} <ExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function CreedPage() {
  return (
    <div className="page-shell creed-page">
      <PageIntro kicker="Our Christian creed" title="Articles of Faith">
        We, as Christian believers and Kingdom educational institutions committed to
        the knowledge of God, the proclamation of the Gospel of Lord Jesus Christ De
        Messiah, Christian education, Biblical Theology, holy living, missionary
        service, peace, righteousness and service to humanity, set forth these
        fundamental beliefs.
      </PageIntro>
      <section className="content-section">
        <p>
          We acknowledge the Holy Scriptures as the supreme and authoritative
          foundation for Christian faith and practice, and confess our faith in the
          One True and Living God, His Son Jesus Christ our Lord and Messiah, and the
          Holy Spirit.
        </p>
        <div className="faith-articles">
          {FAITH_ARTICLES.map((article, index) => (
            <article className="faith-article" key={article.title}>
              <h2>{index + 1}. {article.title}</h2>
              {article.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </article>
          ))}
        </div>
      </section>
      <section className="content-section confession">
        <h2>Our Sacred Confession</h2>
        <ul>
          {SACRED_CONFESSION.map((belief) => (
            <li key={belief}><Check aria-hidden="true" />{belief}</li>
          ))}
        </ul>
      </section>
      <section className="content-section">
        <h2>Our Kingdom Educational Commitment</h2>
        <p>
          In consequence of these fundamental articles of faith, we commit our
          educational and ministerial institutions to the pursuit of:
        </p>
        <ul className="commitment-list">
          {KINGDOM_COMMITMENTS.map((commitment) => <li key={commitment}>{commitment}</li>)}
        </ul>
        <p>
          We seek, by God's grace, to raise men and women who combine faith with
          knowledge, knowledge with wisdom, wisdom with character, character with
          service, and service with love, to the glory of God and the advancement of
          humanity.
        </p>
        <h2>Concluding Doxology</h2>
        <p>
          “To God alone be the glory. May the knowledge of God increase; may the Gospel
          of Lord Jesus Christ be faithfully proclaimed; may Christian education
          produce wisdom and character; and may Kingdom leadership produce peace and
          righteousness. Amen.”
        </p>
      </section>
    </div>
  );
}

function ContactLinks() {
  return (
    <div className="contact-channels">
      <a className="channel" href={`tel:${PHONE}`}>
        <Phone aria-hidden="true" />
        <span className="label">Telephone</span>
        <span className="value">{PHONE}</span>
      </a>
      {WHATSAPP_NUMBERS.map((number) => (
        <a
          className="channel"
          key={number}
          href={`https://wa.me/${number.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageSquare aria-hidden="true" />
          <span className="label">WhatsApp</span>
          <span className="value">{number}</span>
        </a>
      ))}
      {EMAIL_ADDRESSES.map((email) => (
        <a className="channel" key={email} href={`mailto:${email}`}>
          <Mail aria-hidden="true" />
          <span className="label">Email</span>
          <span className="value">{email}</span>
        </a>
      ))}
    </div>
  );
}

function ApplyPage() {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [program, setProgram] = useState("");
  const [level, setLevel] = useState("");
  const [message, setMessage] = useState("");

  const inquiryText = [
    "DEI-ZION PROGRAM INQUIRY",
    "",
    `Name: ${fullName}`,
    `Phone/WhatsApp: ${phoneNumber}`,
    `Program: ${program}`,
    `Level: ${level}`,
    ...(message.trim() ? [`Message: ${message.trim()}`] : []),
  ].join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBERS[0].replace(/\D/g, "")}?text=${encodeURIComponent(inquiryText)}`;

  return (
    <div className="page-shell">
      <PageIntro kicker="Admissions" title="Apply Now">
        Applications for 2027 / 2028 are announced as open. Contact the seminary to ask about current programs, entry requirements,
        available study levels, fees and registration.
      </PageIntro>
      <section className="admissions-banner page-admissions-banner" aria-label="Admissions announcement">
        <p>2027 / 2028 — Applications Now Open</p>
      </section>
      <section className="admission-publication" aria-labelledby="admission-publication-title">
        <span className="kicker">Admission publication</span>
        <h2 id="admission-publication-title">Admission! Admission!! Admission!!!</h2>
        <p className="admission-lead">
          A grand solution for your academics, missionary, divinity, ministerial,
          religious education and social education success is here.
        </p>
        <p>
          Take the opportunity to pursue your Kingdom goal and educational future
          through Dei-Zion Kingdom University Seminary Ltd through study in theology,
          divinity, religious education, Biblical archaeology, ministerial field
          technology, Biblical field laboratory, humanities, business education,
          prophetic ministries, pastoral counselling, Christian leadership and
          English and business communications.
        </p>
        <p>
          Certified diplomas, advanced diplomas, postgraduate diplomas and seminary
          degrees are available at the appropriate approved levels. Request current
          entry requirements, delivery details and fees before applying.
        </p>
        <div className="admission-actions">
          <a className="btn primary" href="#application-form">Complete the Inquiry Form</a>
          <Link className="text-link" to="/programs">
            View programs and study levels <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <p className="admission-signature">
          Courtesy of His Grace, Bishop Prof. Amb. Cyprian Chris Jerusalem Okolie,
          PhD, DD, DHA, D.Hum., Th.D., DDP, JP — Founder / President-Director &amp; Chancellor
        </p>
      </section>
      <section className="content-section application-steps">
        <h2>How to enquire</h2>
        <ol>
          <li><strong>Choose a program.</strong> Review the listed programs and levels.</li>
          <li><strong>Complete the inquiry.</strong> We will prepare a WhatsApp message for you.</li>
          <li><strong>Confirm details before registering.</strong> Request written information about fees, duration, delivery mode and the qualification awarded.</li>
        </ol>
      </section>
      <section className="content-section">
        <h2>Send a program inquiry</h2>
        <p>
          Complete the fields below, then continue to WhatsApp. You can review and
          edit the prefilled message before sending it.
        </p>
        <form
          id="application-form"
          className="inquiry-form"
          onSubmit={(event) => {
            event.preventDefault();
            window.open(whatsappHref, "_blank", "noopener,noreferrer");
          }}
        >
          <label>
            Full name
            <input
              type="text"
              name="fullName"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter full name"
              autoComplete="name"
              required
            />
          </label>
          <label>
            Phone / WhatsApp number
            <input
              type="tel"
              name="phoneNumber"
              value={phoneNumber}
              onChange={(event) => setPhoneNumber(event.target.value)}
              placeholder="Enter phone number"
              autoComplete="tel"
              required
            />
          </label>
          <label>
            Preferred program
            <select
              name="program"
              value={program}
              onChange={(event) => setProgram(event.target.value)}
              required
            >
              <option value="">Select a program</option>
              {PROGRAMS.map((item) => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Preferred level
            <select
              name="level"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              required
            >
              <option value="">Select a level</option>
              {LEVELS.map((item) => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="inquiry-message">
            Your question
            <textarea
              name="message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={5}
              placeholder="Ask about admission, fees, duration or study mode."
            />
          </label>
          <button className="btn primary inquiry-submit" type="submit">
            Continue to WhatsApp
          </button>
        </form>
      </section>
      <section className="content-section">
        <h2>Contact the seminary</h2>
        <ContactLinks />
        <p className="address">{ADDRESS}</p>
      </section>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="page-shell not-found">
      <PageIntro kicker="Page not found" title="We couldn't find that page">
        The address may have changed. Return to the homepage or use the site navigation.
      </PageIntro>
      <Link className="btn primary" to="/">Go to Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
