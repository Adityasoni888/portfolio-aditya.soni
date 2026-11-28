import { useEffect, useRef } from "react";
import { KageLandingPage } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";
import "./app.css";

const GITHUB = "https://github.com/Adityasoni888";
const LINKEDIN = "https://linkedin.com/in/aditya-soni-8556473ab/";
const EMAIL = "adityasoni98178@gmail.com";

function text(element: Element | null, value: string) {
  if (element) element.textContent = value;
}

function makeExternalLink(doc: Document, label: string, href: string) {
  const link = doc.createElement("a");
  link.className = "portfolio-project-link";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  link.addEventListener("click", (event) => event.stopPropagation());
  return link;
}

function applyPortfolioCopy(doc: Document, frame: HTMLIFrameElement) {
  if (doc.documentElement.dataset.adityaPortfolio === "ready") return;

  doc.title = "Aditya Soni — Learning. Building. Becoming.";
  doc.documentElement.dataset.adityaPortfolio = "ready";

  const description = doc.querySelector<HTMLMetaElement>('meta[name="description"]');
  description?.setAttribute(
    "content",
    "Aditya Soni, a first-year Computer Science student at Newton School of Technology in Pune, learning to build with code.",
  );

  const brand = doc.querySelector(".brand-tx");
  if (brand) {
    text(brand.querySelector("b"), "ADITYA SONI");
    text(brand.querySelector("i"), "STUDENT · PUNE, INDIA");
  }

  const navItems = [
    ["The Journey", "旅", "#gate"],
    ["Education & Achievements", "学歴", "#education"],
    ["Sacred Archives", "作品", "#pathways"],
    ["S&AI Contributions", "S&AI", "#sai-contributions"],
    ["Training Grounds", "学び", "#lessons"],
    ["Contact", "連絡", "#eternity"],
  ];
  const navLinks = Array.from(doc.querySelectorAll<HTMLAnchorElement>(".nav-link"));
  while (navLinks.length < navItems.length) {
    const link = doc.createElement("a");
    link.className = "nav-link";
    const label = doc.createElement("span");
    const translation = doc.createElement("span");
    translation.className = "alt";
    link.append(label, translation);
    doc.querySelector(".nav-links")?.append(link);
    navLinks.push(link);
  }
  navLinks.forEach((link, index) => {
    const [label, translation, href] = navItems[index] ?? [];
    if (!label || !translation || !href) return;
    text(link.querySelector("span:first-child"), label);
    text(link.querySelector(".alt"), translation);
    link.href = href;
    link.setAttribute("aria-label", label);
  });

  const eyebrow = doc.querySelector(".hero-top .eyebrow");
  if (eyebrow) {
    eyebrow.innerHTML = '<span class="dot"></span> FIRST-YEAR COMPUTER SCIENCE STUDENT · PUNE';
  }

  const titleLines = ["ADITYA", "SONI", ""];
  const maskedTitleLines = doc.querySelectorAll(".h-hero .mask-line");
  maskedTitleLines.forEach((line, index) => {
    if (index === 0) {
      line.setAttribute("aria-label", "Aditya Soni");
      line.removeAttribute("aria-hidden");
    } else {
      line.setAttribute("aria-hidden", "true");
      line.removeAttribute("aria-label");
    }
  });
  doc.querySelectorAll(".h-hero .mask-line > span").forEach((line, index) => {
    text(line, titleLines[index] ?? "");
  });

  const heroSub = doc.querySelector(".hero-sub");
  if (heroSub) {
    heroSub.replaceChildren();
    const tagline = doc.createElement("span");
    tagline.className = "portfolio-tagline";
    tagline.textContent = "Learning. Building. Becoming.";
    const intro = doc.createElement("span");
    intro.textContent =
      "First-year Computer Science student exploring programming, technology, and creative development.";
    heroSub.append(tagline, doc.createElement("br"), intro);
  }

  const chapterCopy = [
    ["The Journey", "From Jashpur to Pune, beginning with curiosity and code."],
    ["Sacred Archives", "Small projects made while learning, shared as details are verified."],
    ["Training Grounds", "Programming, web foundations, and the tools I’m exploring."],
    ["The Final Shrine", "Connect through GitHub, LinkedIn, or email."],
  ];
  doc.querySelectorAll(".chip").forEach((chip, index) => {
    const [heading, copy] = chapterCopy[index] ?? [];
    if (!heading || !copy) return;
    text(chip.querySelector(".tx b"), heading);
    text(chip.querySelector(".tx p"), copy);
  });
  text(doc.querySelector(".hero-cue > span:first-child"), "Scroll to explore");
  const peek = doc.querySelector(".peek");
  peek?.setAttribute("aria-label", "A small step at a time — Aditya’s learning journey");
  text(peek?.querySelector(".peek-cap .jp") ?? null, "旅");
  text(peek?.querySelector(".peek-cap i") ?? null, "A small step at a time");

  const gateHead = doc.querySelector("#gate .sec-head .k:first-child");
  if (gateHead) gateHead.innerHTML = "<b>01</b> — The Journey";
  text(doc.querySelector("#gate .sec-head .k.jp"), "旅");
  text(doc.querySelector("#gate h2"), "Curiosity is my starting point.");
  text(
    doc.querySelector("#gate .lead"),
    "I’m Aditya, a first-year B.Tech Computer Science and Engineering student at Newton School of Technology in Pune. I’m from Jashpur, Chhattisgarh, and I’m beginning my journey into building with code.",
  );
  text(
    doc.querySelector("#gate .body"),
    "Right now, I’m learning the foundations—Python, HTML and CSS, the command line, Git, and GitHub—one small step at a time. This portfolio is a snapshot of that journey, and it will grow as I do.",
  );
  const gateCopy = doc.querySelector<HTMLElement>("#gate .gate-copy");
  if (gateCopy && !gateCopy.querySelector(".portfolio-portrait")) {
    const portrait = doc.createElement("figure");
    portrait.className = "portfolio-portrait";
    const image = doc.createElement("img");
    image.src = "/profile-photo.jpg";
    image.alt = "Aditya Soni";
    image.width = 150;
    image.height = 150;
    image.loading = "lazy";
    const caption = doc.createElement("figcaption");
    caption.textContent = "Aditya Soni · Pune, India";
    portrait.append(image, caption);
    gateCopy.prepend(portrait);
  }
  const journeyLink = doc.querySelector<HTMLAnchorElement>("#gate .arrowlink");
  if (journeyLink) {
    journeyLink.href = "#pathways";
    text(journeyLink.querySelector("span:first-child"), "Explore the sacred archives");
  }
  const stats = [
    ["B.Tech", "Computer Science"],
    ["CSE", "Engineering"],
    ["01", "First year"],
    ["Pune", "India"],
  ];
  doc.querySelectorAll("#gate .gate-stats > div").forEach((stat, index) => {
    const [value, label] = stats[index] ?? [];
    if (!value || !label) return;
    text(stat.querySelector("b"), value);
    text(stat.querySelector("span"), label);
  });

  const journeySection = doc.querySelector<HTMLElement>("#gate");
  if (journeySection && !doc.getElementById("education")) {
    const education = doc.createElement("section");
    education.className = "education-section";
    education.id = "education";
    education.setAttribute("aria-labelledby", "education-title");

    const sectionHead = doc.createElement("div");
    sectionHead.className = "sec-head";
    const sectionLabel = doc.createElement("span");
    sectionLabel.className = "k";
    sectionLabel.textContent = "Education & Achievements";
    const rule = doc.createElement("span");
    rule.className = "rule";
    sectionHead.append(sectionLabel, rule);

    const heading = doc.createElement("h2");
    heading.className = "display h-sec education-title";
    heading.id = "education-title";
    heading.textContent = "A foundation for what’s next.";
    const introduction = doc.createElement("p");
    introduction.className = "body-lg education-intro";
    introduction.textContent = "My academic path and the subjects I’m exploring in my first year of Computer Science and Engineering.";

    const grid = doc.createElement("div");
    grid.className = "education-grid";
    const degree = doc.createElement("article");
    degree.className = "education-card";
    degree.innerHTML = '<span class="education-kicker">Undergraduate · 4-year program</span><h3>B.Tech in Computer Science and Engineering</h3><p>Newton School of Technology · Pune</p><span class="education-date">Started 2026–27 · Expected completion 2030</span>';
    const school = doc.createElement("article");
    school.className = "education-card";
    school.innerHTML = '<span class="education-kicker">School education</span><h3>Class XII</h3><p>Completed in the 2025–26 academic year.</p>';

    const coursework = doc.createElement("article");
    coursework.className = "education-card education-card-wide";
    const courseLabel = doc.createElement("span");
    courseLabel.className = "education-kicker";
    courseLabel.textContent = "First-year coursework";
    const courses = doc.createElement("ul");
    courses.className = "education-courses";
    [
      "Mathematical Concepts for Computer Science",
      "Fundamentals of Engineering Physics",
      "System & AI Essentials",
      "Fundamentals of Programming",
      "Digital Problem-Solving",
    ].forEach((course) => {
      const item = doc.createElement("li");
      item.textContent = course;
      courses.append(item);
    });
    coursework.append(courseLabel, courses);

    const achievement = doc.createElement("article");
    achievement.className = "education-card education-card-wide education-achievement";
    const achievementLabel = doc.createElement("span");
    achievementLabel.className = "education-kicker";
    achievementLabel.textContent = "Open-source achievement";
    const achievementCopy = doc.createElement("p");
    achievementCopy.textContent = "Contributed to 10 S&AI task pull requests, covering tasks R58-T021 through R58-T030 in the Java Exercism repository.";
    const achievementLink = doc.createElement("a");
    achievementLink.href = "#sai-contributions";
    achievementLink.className = "education-achievement-link";
    achievementLink.textContent = "See the S&AI contributions ↗";
    achievement.append(achievementLabel, achievementCopy, achievementLink);

    grid.append(degree, school, coursework, achievement);
    education.append(sectionHead, heading, introduction, grid);
    journeySection.after(education);
  }

  const archiveHead = doc.querySelector("#pathways .sec-head .k:first-child");
  if (archiveHead) archiveHead.innerHTML = "<b>02</b> — Sacred Archives";
  text(doc.querySelector("#pathways .sec-head .k.jp"), "作品");
  const projects = [
    {
      name: "SearchLab",
      label: "Mini search engine experiment",
      status: "Repository ↗",
      href: `${GITHUB}/mini_google`,
    },
    {
      name: "MiniGit",
      label: "A small Git rebuilt in Python",
      status: "Repository ↗",
      href: `${GITHUB}/minigit`,
    },
    {
      name: "Alankar Jewellers",
      label: "Details and status are not verified.",
      status: "Repository to verify",
    },
  ];
  doc.querySelectorAll<HTMLElement>("#pathways .card").forEach((card, index) => {
    const project = projects[index];
    if (!project) return;
    text(card.querySelector(".card-lab b"), project.name);
    text(card.querySelector(".card-lab .jp"), `0${index + 1}`);
    const meta = card.querySelector(".card-meta");
    if (!meta) return;
    meta.replaceChildren();
    const description = doc.createElement("span");
    description.textContent = project.label;
    meta.append(description);
    if (project.href) meta.append(makeExternalLink(doc, project.status, project.href));
    else {
      const status = doc.createElement("span");
      status.className = "portfolio-project-status";
      status.textContent = project.status;
      meta.append(status);
    }
  });

  const saiPullRequests = [
    { number: 73, task: "R58-T021", title: "allergies: Resolve canonical case rationales", summary: "Explained test coverage and documented canonical case mappings.", state: "Open" },
    { number: 74, task: "R58-T022", title: "isbn-verifier: Document test maintenance", summary: "Mapped canonical tests and added a repeatable round-trip check.", state: "Open" },
    { number: 75, task: "R58-T023", title: "bowling: Record mutation analysis and debugging hints", summary: "Documented a mutation case and the test that catches the scoring bug.", state: "Open" },
    { number: 76, task: "R58-T024", title: "house: Improve reference readability", summary: "Clarified recursive verse construction and improved the reference implementation's readability.", state: "Open" },
    { number: 78, task: "R58-T025", title: "forth: Document evaluator complexity", summary: "Analyzed evaluator complexity and recorded benchmarks and maintenance notes.", state: "Open" },
    { number: 79, task: "R58-T026", title: "darts: Compare squared-distance approaches", summary: "Compared distance calculations and documented the trade-offs with a worked example.", state: "Open" },
    { number: 91, task: "R58-T027", title: "all-your-base: Explain primitive stream validation", summary: "Documented Java stream validation and added a small executable example.", state: "Open" },
    { number: 92, task: "R58-T028", title: "nucleotide-count: Validate exercise file metadata", summary: "Added a file-role map and checks for missing or unsafe exercise paths.", state: "Open" },
    { number: 93, task: "R58-T029", title: "intergalactic-transmission: Add an isolated reference runner", summary: "Built a test runner for reference behavior, failures, and cleanup checks.", state: "Open" },
    { number: 94, task: "R58-T030", title: "grep: Clarify fixed-string flag behavior", summary: "Added a hint walkthrough for fixed-string and line-number matching behavior.", state: "Open" },
  ];
  const archive = doc.querySelector<HTMLElement>("#pathways");
  if (archive && !doc.getElementById("sai-contributions")) {
    const section = doc.createElement("section");
    section.className = "sai-section";
    section.id = "sai-contributions";
    section.setAttribute("aria-labelledby", "sai-contributions-title");

    const sectionHead = doc.createElement("div");
    sectionHead.className = "sec-head";
    const sectionLabel = doc.createElement("span");
    sectionLabel.className = "k";
    sectionLabel.textContent = "S&AI — Open-Source Contributions";
    const rule = doc.createElement("span");
    rule.className = "rule";
    const repositoryLink = doc.createElement("a");
    repositoryLink.className = "sai-repository-link";
    repositoryLink.href = "https://github.com/S-AI-Projects/exercism-java/pulls";
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener noreferrer";
    repositoryLink.textContent = "View repository ↗";
    sectionHead.append(sectionLabel, rule, repositoryLink);

    const heading = doc.createElement("h2");
    heading.className = "display h-sec sai-title";
    heading.id = "sai-contributions-title";
    heading.textContent = "Learning through open source.";
    const introduction = doc.createElement("p");
    introduction.className = "body-lg sai-intro";
    introduction.textContent = "Pull requests I’ve contributed to S&AI Projects’ Java Exercism repository, covering hints, reference code, and test tooling.";
    const totals = doc.createElement("p");
    totals.className = "sai-totals";
    totals.textContent = "10 pull requests · all open";

    const list = doc.createElement("div");
    list.className = "sai-pr-list";
    list.setAttribute("aria-label", "S&AI pull requests");
    saiPullRequests.forEach((pr) => {
      const item = doc.createElement("article");
      item.className = "sai-pr-item";
      const meta = doc.createElement("div");
      meta.className = "sai-pr-meta";
      const task = doc.createElement("span");
      task.textContent = `#${pr.number} · ${pr.task}`;
      const state = doc.createElement("span");
      state.className = `sai-pr-state ${pr.state.toLowerCase()}`;
      state.textContent = pr.state;
      meta.append(task, state);
      const link = doc.createElement("a");
      link.className = "sai-pr-title";
      link.href = `https://github.com/S-AI-Projects/exercism-java/pull/${pr.number}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = pr.title;
      const summary = doc.createElement("p");
      summary.textContent = pr.summary;
      item.append(meta, link, summary);
      list.append(item);
    });

    section.append(sectionHead, heading, introduction, totals, list);
    archive.after(section);
  }

  const trainingHead = doc.querySelector("#lessons .sec-head .k:first-child");
  if (trainingHead) trainingHead.innerHTML = "<b>03</b> — Training Grounds";
  text(doc.querySelector("#lessons .sec-head .k.jp"), "学び");
  text(doc.querySelector("#lessons .cur-head h2"), "Foundations in progress.");
  text(
    doc.querySelector("#lessons .cur-head p"),
    "These are the ideas and tools I’m exploring now. Each one is a new way to think, make, and understand how software works.",
  );
  const learningSteps = [
    ["Programming fundamentals", "Building a practical understanding of logic, variables, and how programs fit together."],
    ["Python problem solving", "Working through small problems and learning to turn ideas into code."],
    ["Recursion and algorithms", "Exploring ways to break a problem into clear, repeatable steps."],
    ["Web development", "Learning HTML and CSS to make pages that are clear and responsive."],
    ["Open-source contribution", "Learning how shared projects work through S&AI contributions to the Java Exercism repository."],
  ];
  doc.querySelectorAll<HTMLElement>("#lessons .les").forEach((lesson, index) => {
    const [heading, copy] = learningSteps[index] ?? [];
    if (!heading || !copy) return;
    const headingElement = lesson.querySelector("h3");
    if (headingElement) headingElement.textContent = heading;
    text(lesson.querySelector("p"), copy);
    text(lesson.querySelector(".t"), "IN PROGRESS");
  });

  const contactEyebrow = doc.querySelector("#eternity .eyebrow");
  text(contactEyebrow, "04 — THE FINAL SHRINE · GET IN TOUCH");
  const contactHeading = doc.querySelector("#eternity h2");
  if (contactHeading) contactHeading.innerHTML = "Let’s build<br/><span>something meaningful.</span>";
  text(
    doc.querySelector("#eternity .body-lg"),
    "I’m learning one step at a time. If you’d like to connect or build something together, I’d be glad to hear from you.",
  );
  const cta = doc.querySelector<HTMLAnchorElement>("#eternity .cta");
  if (cta) {
    cta.href = `mailto:${EMAIL}`;
    cta.setAttribute("aria-label", `Email Aditya at ${EMAIL}`);
    text(cta.querySelector("span"), "Email Aditya");
  }
  let contactLinks = doc.querySelector<HTMLDivElement>(".portfolio-contact-links");
  if (!contactLinks) {
    contactLinks = doc.createElement("div");
    contactLinks.className = "portfolio-contact-links";
    contactLinks.setAttribute("aria-label", "Contact links");
    cta?.after(contactLinks);
  }
  contactLinks.replaceChildren(
    makeExternalLink(doc, "GitHub ↗", GITHUB),
    makeExternalLink(doc, "LinkedIn ↗", LINKEDIN),
    Object.assign(doc.createElement("a"), { href: `mailto:${EMAIL}`, textContent: "Email ↗" }),
  );

  const footerBrand = doc.querySelector(".foot-brand p");
  text(
    footerBrand,
    "A B.Tech CSE student at Newton School of Technology in Pune, beginning from Jashpur, Chhattisgarh. Learning Python, web foundations, and the tools behind collaborative software.",
  );
  const footerColumns = doc.querySelectorAll<HTMLElement>(".foot-grid > div:not(.foot-brand)");
  const footerData = [
    {
      title: "Explore",
      links: [["The Journey", "#gate"], ["Education & Achievements", "#education"], ["Sacred Archives", "#pathways"], ["S&AI Contributions", "#sai-contributions"], ["Training Grounds", "#lessons"], ["Contact", "#eternity"]],
    },
    {
      title: "Learning",
      links: [["Python problem solving", "#lessons"], ["Recursion and algorithms", "#lessons"], ["Web development", "#lessons"], ["Open-source contribution", "#lessons"]],
    },
    {
      title: "Elsewhere",
      links: [["GitHub ↗", GITHUB], ["LinkedIn ↗", LINKEDIN], ["Email ↗", `mailto:${EMAIL}`]],
    },
  ];
  footerColumns.forEach((column, index) => {
    const data = footerData[index];
    if (!data) return;
    text(column.querySelector("h4"), data.title);
    const list = column.querySelector("ul");
    if (!list) return;
    list.replaceChildren();
    data.links.forEach(([label, href]) => {
      const item = doc.createElement("li");
      const link = doc.createElement("a");
      link.href = href;
      link.textContent = label;
      if (href.startsWith("https://")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      item.append(link);
      list.append(item);
    });
  });
  const footerBase = doc.querySelectorAll(".foot-base > span");
  text(footerBase[0] ?? null, "© 2026 Aditya Soni");
  text(footerBase[1] ?? null, "Learning. Building. Becoming.");
  text(footerBase[2] ?? null, "Jashpur · Pune · India");

  if (!doc.getElementById("aditya-portfolio-overrides")) {
    const style = doc.createElement("style");
    style.id = "aditya-portfolio-overrides";
    style.textContent = `
      .h-hero .mask-line:nth-child(3) { display: none; }
      .portfolio-tagline { display: block; margin-bottom: 10px; color: #dfe7e0; letter-spacing: .025em; }
      .hero-sub { max-width: min(39ch, 490px); }
      .portfolio-portrait { display:flex; align-items:center; gap:16px; margin:0 0 24px; }
      .portfolio-portrait img { display:block; width:clamp(76px, 8vw, 104px); height:clamp(76px, 8vw, 104px); object-fit:cover; border-radius:50%; border:1px solid rgba(224,35,28,.72); box-shadow:0 0 0 5px rgba(223,231,224,.04), 0 12px 34px rgba(0,0,0,.35); }
      .portfolio-portrait figcaption { color:#c5cec8; font-size:10px; letter-spacing:.2em; text-transform:uppercase; }
      .education-section { position:relative; padding:clamp(72px,12vh,140px) var(--pad); border-top:1px solid var(--line-soft); background:linear-gradient(180deg,rgba(5,7,10,.55),rgba(5,7,10,.78)); scroll-margin-top:80px; }
      .education-section .sec-head { margin-bottom:28px; }
      .education-title { max-width:18ch; font-size:clamp(30px,3.4vw,48px); }
      .education-intro { max-width:64ch; margin:16px 0 28px; }
      .education-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
      .education-card { min-width:0; padding:20px; border:1px solid rgba(223,231,224,.13); background:rgba(4,7,10,.5); }
      .education-card-wide { grid-column:1 / -1; }
      .education-kicker { display:block; margin-bottom:12px; color:#e77b68; font-size:9px; letter-spacing:.19em; text-transform:uppercase; }
      .education-card h3 { color:#dfe7e0; font-size:17px; line-height:1.45; }
      .education-card p { margin:9px 0 0; color:#a0aaa4; font-size:12px; line-height:1.65; }
      .education-date { display:block; margin-top:12px; color:#8f9a93; font-size:10px; letter-spacing:.1em; }
      .education-courses { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px 24px; margin:0; padding-left:18px; color:#aeb8b1; font-size:12px; line-height:1.6; }
      .education-courses li::marker { color:#e77b68; }
      .education-achievement-link { display:inline-block; margin-top:12px; color:#e77b68; font-size:10px; letter-spacing:.14em; text-decoration:none; text-transform:uppercase; border-bottom:1px solid rgba(224,35,28,.48); padding-bottom:4px; }
      .education-achievement-link:hover,.education-achievement-link:focus-visible { color:#f1b2a8; }
      .sai-section { position:relative; padding:clamp(64px,10vh,120px) var(--pad) clamp(50px,8vh,90px); border-top:1px solid var(--line-soft); background:linear-gradient(180deg,rgba(5,7,10,.42),rgba(5,7,10,.72)); scroll-margin-top:80px; }
      .sai-section .sec-head { margin-bottom:28px; }
      .sai-repository-link { color:#e77b68; text-decoration:none; font-size:10px; letter-spacing:.16em; text-transform:uppercase; white-space:nowrap; }
      .sai-repository-link:hover,.sai-repository-link:focus-visible,.sai-pr-title:hover,.sai-pr-title:focus-visible { color:#f1b2a8; }
      .sai-title { max-width:18ch; font-size:clamp(28px,3.2vw,46px); }
      .sai-intro { max-width:62ch; margin:16px 0 10px; }
      .sai-totals { margin:0 0 24px; color:#e77b68; font-size:10px; letter-spacing:.18em; text-transform:uppercase; }
      .sai-pr-list { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px 18px; }
      .sai-pr-item { min-width:0; padding:17px 18px 16px; border:1px solid rgba(223,231,224,.12); background:rgba(4,7,10,.48); }
      .sai-pr-meta { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:9px; color:#89948d; font-size:9px; letter-spacing:.15em; text-transform:uppercase; }
      .sai-pr-state { flex:0 0 auto; }
      .sai-pr-state.open { color:#a8c9a8; }
      .sai-pr-state.closed { color:#e5a296; }
      .sai-pr-title { color:#dfe7e0; text-decoration:none; font-size:13px; line-height:1.5; }
      .sai-pr-item p { margin:7px 0 0; color:#929d96; font-size:11px; line-height:1.6; }
      .brand-tx b { letter-spacing: .16em; }
      .brand-tx i { letter-spacing: .16em; }
      .card-meta { align-items: flex-start; gap: 10px; flex-wrap: wrap; }
      .portfolio-project-link, .portfolio-project-status { color: #e77b68; white-space: nowrap; }
      .portfolio-project-link { text-decoration: none; border-bottom: 1px solid rgba(224,35,28,.48); }
      .portfolio-project-link:hover, .portfolio-project-link:focus-visible { color: #f1b2a8; border-color: currentColor; }
      #pathways .card-lab .jp { font-family: 'FragmentMono', ui-monospace, monospace; font-size: 10px; letter-spacing: .14em; }
      #eternity h2 span { color: #e0231c; }
      .portfolio-contact-links { display: flex; justify-content: center; gap: clamp(18px, 3vw, 42px); flex-wrap: wrap; margin-top: 27px; }
      .portfolio-contact-links a { color: #c5cec8; text-decoration: none; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; border-bottom: 1px solid rgba(224,35,28,.48); padding-bottom: 5px; }
      .portfolio-contact-links a:hover, .portfolio-contact-links a:focus-visible { color: #fff; border-color: #e0231c; }
      @media (max-width: 620px) {
        .hero-sub { max-width: 34ch; }
        .sai-pr-list { grid-template-columns:1fr; }
        .education-grid,.education-courses { grid-template-columns:1fr; }
        .education-card-wide { grid-column:auto; }
        .sai-section .sec-head { gap:10px; }
        .sai-repository-link { font-size:8px; letter-spacing:.1em; }
        .sai-pr-item { padding:14px; }
        .portfolio-contact-links { gap: 18px; }
        .portfolio-contact-links a { font-size: 10px; letter-spacing: .12em; }
        .card-meta { font-size: 10px; }
      }
    `;
    doc.head.append(style);
  }

  frame.parentElement?.setAttribute("data-portfolio-ready", "true");
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const attachFrame = () => {
      const frame = root.querySelector<HTMLIFrameElement>("iframe");
      if (!frame || frame.dataset.portfolioListener === "attached") return false;
      frame.dataset.portfolioListener = "attached";
      const adapt = () => {
        const doc = frame.contentDocument;
        if (!doc || !doc.URL.endsWith("/landing-pages/kage.html")) return;
        applyPortfolioCopy(doc, frame);
      };
      frame.addEventListener("load", adapt);
      if (frame.contentDocument?.readyState === "complete") adapt();
      return true;
    };

    if (attachFrame()) return;
    const observer = new MutationObserver(() => {
      if (attachFrame()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={rootRef} className="shader-frame" aria-label="Aditya Soni portfolio">
      <KageLandingPage
        headingFont="onest"
        bodyFont="onest"
        headingWeight="400"
        bodyWeight="300"
        primaryColor="#e0231c"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
      />
    </main>
  );
}
