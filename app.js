{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* Articles: add new pieces at the top. */
const works = [
  ['c', 2026, 'Check the evidence, not the prose: editorial judgement in the age of AI', 'Committee on Publication Ethics, guest editorial', 'https://publicationethics.org/news-opinion/looking-beyond-ai-use-judging-work-its-own-merit'],
  ['c', 2026, 'Liver disease in the Americas: reflections from ALEH 2026', 'The Lancet Regional Health – Americas', 'https://doi.org/10.1016/j.lana.2026.101659'],
  ['c', 2026, 'Artificial intelligence for Amazonian health: validation is the price of entry', 'The Lancet Regional Health – Americas, with Serrao, Lasmar, Nakayama and Celi', 'https://doi.org/10.1016/j.lana.2026.101627'],
  ['c', 2026, '5 years of The Lancet Regional Health – Americas', 'The Lancet Regional Health – Americas, with Vila, Woolcott and Dario', 'https://doi.org/10.1016/j.lana.2026.101639'],
  ['c', 2026, 'The new era of evidence search, generation, and interpretation', 'OncoDaily', 'https://oncodaily.com/community/gustavo-monnerat-472119'],
  ['c', 2026, 'Medical AI should have to show its work', 'Essay, PDF', 'medical-ai-should-show-its-work.pdf'],
  ['c', 2025, 'Assessing AI policies in scientific publishing: are we prepared for the future?', 'Science Editor, with Chauhan, Flanagin, Goodell and others', 'https://www.csescienceeditor.org/article/assessing-ai-policies-in-scientific-publishing'],
  ['c', 2024, '5 years of The Lancet Digital Health', 'The Lancet Digital Health, with Sarkar, Samuel and Dunbar', 'https://doi.org/10.1016/S2589-7500(24)00073-6'],
  ['r', 2025, 'Mitochondrial proteome landscape unveils key insights into melanoma severity and treatment strategies', 'Cancer, co-author', 'https://doi.org/10.1002/cncr.35897'],
  ['r', 2025, 'Metabolic insights into hypoxia adaptation in adolescent athletes at different altitudes', 'Frontiers in Molecular Biosciences, co-author', 'https://doi.org/10.3389/fmolb.2025.1571103'],
  ['r', 2023, 'Aging triggers mitochondrial dysfunction in mice', 'International Journal of Molecular Sciences, co-author', 'https://doi.org/10.3390/ijms241310591'],
  ['r', 2022, 'Modelling premature cardiac aging with induced pluripotent stem cells from a Hutchinson-Gilford progeria syndrome patient', 'Frontiers in Physiology, first author', 'https://doi.org/10.3389/fphys.2022.1007418'],
  ['r', 2020, 'Different signatures of high cardiorespiratory capacity revealed with metabolomic profiling in elite athletes', 'International Journal of Sports Physiology and Performance, first author', 'https://doi.org/10.1123/ijspp.2019-0267'],
  ['r', 2016, 'Macrophage-dependent IL-1β production induces cardiac arrhythmias in diabetic mice', 'Nature Communications, first author, 328 citations', 'https://doi.org/10.1038/ncomms13344']
];
const talks = [
  ['Artificial intelligence and the future of the scientific workforce: a publisher’s perspective', 'AI in Clinical Trials Symposium, University of Bordeaux and The George Institute, June 2026', 'https://ai-trials-2026.sciencesconf.org/page/program?lang=en', 'Programme'],
  ['Beyond efficiency: designing trust, governance, and local relevance for AI in medical affairs', 'DIA/Sindusfarma LATAM Medical Affairs Meeting, São Paulo, December 2025', 'ai-in-medical-affairs-dia-2025.pdf', 'Slides'],
  ['Assessing AI policies in scientific publishing: are we prepared for the future?', 'Council of Science Editors Annual Meeting, Minneapolis, 2025', 'https://www.csescienceeditor.org/article/assessing-ai-policies-in-scientific-publishing', 'Session report'],
  ['Pasteur Network Annual Meeting', 'Rio de Janeiro, October 2024'],
  ['How to publish high-impact research in top journals', 'Interview with OncoDaily TV', 'https://www.youtube.com/watch?v=vvpwSvnqh1E', 'Watch']
];
const posts = [
  ['Reimagining articles with AI agents', 'Paper2Agent turns a study into an agent that runs its own methods. October 2026.', 'reimagining-articles-with-ai-agents'],
  ['Using AI in medical research and publishing', 'What to delegate, what to verify, and what must remain human. October 2026.', 'using-ai-in-medical-research-and'],
  ['Everything you know about spotting AI text is out of date', 'August 2026.', 'everything-you-know-about-spotting']
];
/* Logos: start of the journal name, file in img/logos, width, height. Without a logo the card shows the name. */
const logos = [
  ['The Lancet Regional Health – Americas', 'lanam.svg', 168, 24],
  ['The Lancet Digital Health', 'landig.svg', 110, 34],
  ['Committee on Publication Ethics', 'cope.svg', 77, 48],
  ['OncoDaily', 'oncodaily.svg', 116, 24]
];
const logo = j => {
  const l = logos.find(([n]) => j.startsWith(n));
  return l ? `<img src="img/logos/${l[1]}" width="${l[2]}" height="${l[3]}" alt="">` : `<em>${esc(j.split(',')[0])}</em>`;
};
const go = u => /\.pdf$/.test(u) ? 'PDF' : 'Read';
const arr = '<svg class="arr" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';

$('cards').innerHTML = works.filter(w => w[0] === 'c').map(([, y, t, j, u]) =>
  `<li><a href="${esc(u)}"><div class="src">${logo(j)}<time>${y}</time></div><b>${esc(t)}</b><i>${esc(j)}</i><span>${go(u)} ${arr}</span></a></li>`).join('');
$('research').innerHTML = works.filter(w => w[0] === 'r').map(([, y, t, j, u]) =>
  `<li><a href="${esc(u)}"><time>${y}</time><span><b>${esc(t)}</b><i>${esc(j)}</i></span>${arr}</a></li>`).join('');
$('talklist').innerHTML = talks.map(([t, w, u, l]) =>
  `<li><b>${esc(t)}</b><span>${esc(w)}</span>${u ? `<a href="${u}">${l} ${arr}</a>` : ''}</li>`).join('');
$('posts').innerHTML = posts.map(([t, d, u]) =>
  `<li><a href="https://gustavonewsletter.substack.com/p/${u}"><b>${esc(t)}</b><span>${esc(d)}</span>${arr}</a></li>`).join('');

/* Card row: arrows move one card at a time. */
const row = $('cards'), step = d => row.scrollBy({ left: d * (row.children[1].offsetLeft - row.children[0].offsetLeft), behavior: 'smooth' });
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
const ends = () => { $('prev').disabled = row.scrollLeft < 8; $('next').disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
row.addEventListener('scroll', ends, { passive: true });
addEventListener('resize', ends);
ends();
}
