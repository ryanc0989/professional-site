// The articles are the source for both routes, in chronological order.
const byId = id => document.getElementById(id);
const stories = Array.from(document.querySelectorAll('article'));
const firstDisney = stories.findIndex(story => story.dataset.id === 'abc');
const mapOrder = ['marvel', 'natgeo', 'abc', 'cuento', 'personalization', 'aix'];
const mapLinks = new Map();
const yearLinks = new Map();

function station(story, view) {
  const { id, name, date } = story.dataset;
  const link = document.createElement('a');
  link.href = '#' + view + '/' + id;
  link.dataset.stop = id;
  link.setAttribute('aria-label', story.querySelector('h2').textContent + ', ' + date);
  const label = document.createElement('span');
  label.textContent = name;
  const year = document.createElement('small');
  year.textContent = date;
  if (view === 'timeline') {
    if (id === 'aix') label.textContent = 'AIX';
    if (id === 'natgeo') label.textContent = 'Nat Geo';
    link.append(year, label);
  } else {
    link.append(label);
    if (!mapOrder.includes(id)) {
      link.className = 'feeder';
      link.append(year);
    }
  }
  return link;
}

for (const story of stories) {
  const { id, date } = story.dataset;
  const heading = story.querySelector('h2');
  const kicker = document.createElement('p');
  kicker.className = 'kicker';
  kicker.textContent = date + '   /   ' + heading.textContent;
  heading.before(kicker);
  mapLinks.set(id, station(story, 'map'));
  yearLinks.set(id, station(story, 'timeline'));
}
for (const id of mapOrder) byId('stops').append(mapLinks.get(id));
for (const story of stories.slice(0, firstDisney)) byId('stops').append(mapLinks.get(story.dataset.id));
byId('years').append(...yearLinks.values());

function centerMilestone() {
  const rail = document.querySelector('.rail-scroll');
  const node = byId('years').querySelector('[aria-current]');
  rail.scrollLeft = node.offsetLeft + (node.offsetWidth - rail.clientWidth) / 2;
}

function render() {
  const [view, key] = location.hash.slice(1).split('/');
  const timeline = view === 'timeline';
  const selected = stories.find(story => story.dataset.id === key)
    || stories.find(story => story.dataset.id === 'cuento');
  const index = stories.indexOf(selected);
  const { id } = selected.dataset;
  const title = selected.querySelector('h2').textContent;
  document.body.className = timeline ? 'timeline' : 'map';
  document.title = title + ' · ' + (timeline ? 'Timeline' : 'Project map') + ' — Ryan Cardone';
  document.querySelector('meta[name="theme-color"]').content = timeline ? '#111116' : '#072f2a';

  for (const story of stories) {
    story.hidden = story !== selected;
    for (const links of [mapLinks, yearLinks]) {
      const link = links.get(story.dataset.id);
      if (story === selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }
  for (const mode of ['map', 'timeline']) {
    const link = byId(mode + '-link');
    link.href = '#' + mode + '/' + id;
    if (mode === document.body.className) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  byId('hint').href = (timeline ? '#map/' : '#timeline/') + id;
  byId('hint').textContent = 'See ' + title + (timeline ? ' on the map →' : ' on the timeline →');
  byId('position').textContent = (index + 1) + ' / ' + stories.length;
  byId('prev').href = yearLinks.get(stories[(index + stories.length - 1) % stories.length].dataset.id).href;
  byId('next').href = yearLinks.get(stories[(index + 1) % stories.length].dataset.id).href;
  if (timeline) centerMilestone();
}

for (const nav of [byId('years'), byId('stops')]) {
  nav.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const links = Array.from(nav.children);
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    let i = (links.indexOf(event.target) + step + links.length) % links.length;
    if (event.key === 'Home') i = 0;
    if (event.key === 'End') i = links.length - 1;
    links[i].focus({ preventScroll: true });
    links[i].click();
  });
}
for (const button of document.querySelectorAll('[data-dialog]')) {
  button.addEventListener('click', () => byId(button.dataset.dialog).showModal());
}
render();
byId('stories').setAttribute('aria-live', 'polite');
byId('stories').setAttribute('aria-atomic', 'true');
window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  if (document.body.classList.contains('timeline')) centerMilestone();
});
