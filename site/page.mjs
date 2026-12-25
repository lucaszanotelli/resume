// Turns resume.json (JSON Resume schema) into the page's HTML.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (url, text) => (url ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text));

// Without UTC, 2023-01-01 prints as Dec 2022 on a machine in Brazil.
const month = (date) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const time = (date) => `<time datetime="${esc(date)}">${month(date)}</time>`;
const period = ({ startDate, endDate }) =>
  `<span class="period">${time(startDate)} – ${endDate ? time(endDate) : 'Present'}</span>`;

// shortcut: separate stints at one organization share a block, split them if that ever happens
const groupBy = (entries = [], key) => Object.entries(Object.groupBy(entries, (e) => e[key]));
const span = (entries) => ({
  startDate: entries.map((e) => e.startDate).sort()[0],
  endDate: entries.every((e) => e.endDate)
    ? entries.map((e) => e.endDate).sort().at(-1)
    : undefined,
});

function organization([name, entries]) {
  const roles = entries.map((e) => {
    const title = e.position ?? e.area ?? e.description;
    const points = e.highlights ?? e.courses ?? [];
    return [
      title && `<h4>${esc(title)}${entries.length > 1 ? ` ${period(e)}` : ''}</h4>`,
      e.summary && `<p>${esc(e.summary)}</p>`,
      points.length && `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`,
    ]
      .filter(Boolean)
      .join('\n');
  });
  return `<article>
      <h3>${link(entries[0].url, name)} ${period(span(entries))}</h3>
      ${roles.join('\n')}
    </article>`;
}

const levels = ['Master', 'Advanced', 'Intermediate', 'Beginner'];
const byLevel = ([a], [b]) => levels.indexOf(a) - levels.indexOf(b);

const section = (title, items = [], body) =>
  items.length ? `<section><h2>${title}</h2>${body(items)}</section>` : '';
const facts = (rows) =>
  `<dl>${rows.map(([term, html]) => `<dt>${esc(term)}</dt><dd>${html}</dd>`).join('')}</dl>`;

export default function render(resume, css) {
  const { basics } = resume;
  const education = groupBy(resume.education, 'institution');
  const work = groupBy(resume.work, 'name');
  const projects = groupBy(resume.projects, 'name');
  const volunteer = groupBy(resume.volunteer, 'organization');
  const job = resume.work.find((w) => !w.endDate);
  const country = new Intl.DisplayNames('en', { type: 'region' }).of(basics.location.countryCode);

  const url = new URL(basics.url).href;
  const [profession, ...stack] = basics.label.split(' | ');
  const title = `${basics.name} | ${profession}`;
  const role = job ? `${job.position} at ${job.name}` : profession;
  const description = `${role}, based in ${basics.location.city}, ${country}. ${stack.join(', ')}`;

  // Email and phone stay out of here: Cloudflare only hides addresses in the visible HTML.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: basics.name,
      url,
      image: basics.image,
      description: basics.summary,
      jobTitle: job?.position,
      worksFor: job && { '@type': 'Organization', name: job.name, url: job.url },
      alumniOf: resume.education?.map((e) => ({
        '@type': 'CollegeOrUniversity',
        name: e.institution,
        url: e.url,
      })),
      address: {
        '@type': 'PostalAddress',
        addressLocality: basics.location.city,
        addressRegion: basics.location.region,
        addressCountry: basics.location.countryCode,
      },
      knowsAbout: resume.skills?.map((s) => s.name),
      knowsLanguage: resume.languages?.map((l) => l.language),
      sameAs: basics.profiles.map((p) => p.url),
    },
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(url)}">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(basics.image)}">
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="favicon.ico">
  <link rel="preload" href="archivo.woff2" as="font" type="font/woff2" crossorigin>
  <style>${css}</style>
  <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <header>
    <img src="photo.jpg" alt="${esc(basics.name)}" width="460" height="460">
    <h1>${esc(basics.name)}</h1>
    <p class="label">${esc(basics.label)}</p>
    <p class="place">${esc(basics.location.city)}, ${esc(basics.location.region)}, ${esc(country)}</p>
    <ul class="contact">
      <li><a href="mailto:${esc(basics.email)}">${esc(basics.email)}</a></li>
      <li><a href="tel:${esc(basics.phone.replace(/[^+\d]/g, ''))}">${esc(basics.phone)}</a></li>
      ${basics.profiles.map((p) => `<li>${link(p.url, p.network)}</li>`).join('\n')}
      <li><button type="button" onclick="print()">Save as PDF</button></li>
    </ul>
  </header>
  <main>
    <p class="summary">${esc(basics.summary)}</p>
    ${section('Work experience', work, (list) => list.map(organization).join('\n'))}
    ${section('Skills', resume.skills, (skills) =>
      facts(
        groupBy(skills, 'level')
          .sort(byLevel)
          .map(([level, list]) => [
            level,
            list
              .map((s) => esc(s.name) + (s.description ? ` <small>(${esc(s.description)})</small>` : ''))
              .join(', '),
          ]),
      ),
    )}
    ${section('Education', education, (list) => list.map(organization).join('\n'))}
    ${section('Languages', resume.languages, (list) => facts(list.map((l) => [l.language, esc(l.fluency)])))}
    ${section('Projects', projects, (list) => list.map(organization).join('\n'))}
    ${section('Volunteering', volunteer, (list) => list.map(organization).join('\n'))}
    ${section('Interests', resume.interests, (list) => facts(list.map((i) => [i.name, esc(i.keywords.join(', '))])))}
  </main>
</body>
</html>
`;
}
