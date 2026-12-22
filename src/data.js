// All site content lives here. Edit this file to change text, films or photo sets.
import manifest from '../public/photos/work/manifest.json';

export const CONTACT = {
  email: 'sudharshana.supreet@gmail.com',
  phone: '(945) 237-0679',
  tel: '+19452370679',
  instagram: 'https://www.instagram.com/flicks_focused',
  linktree: 'https://linktr.ee/flicks_focused',
  youtube: 'https://www.youtube.com/@supreetsudharshana9320',
  linkedin: 'https://www.linkedin.com/in/supreet-sudharshana/',
  engineering: 'https://supreets2008.github.io/engineering-portfolio/'
};

export const PROFILE = {
  name: 'Supreet Sudharshana',
  first: 'Supreet',
  last: 'Sudharshana',
  role: 'Photographer & filmmaker',
  business: 'Flicks_Focused',
  since: 2022,
  base: 'Melissa, TX & DFW · College Station',
  intro:
    'I direct, shoot and edit: short films, sports hype videos, school promos and live broadcasts, plus portrait, prom and event photography. Flicks_Focused is the name I work under.',
  about: [
    "I've been behind a camera since 2022, starting in Melissa High School's audio-video program. Since then I've directed and shot short films for the MHS Film Fest, cut hype videos for Cardinals athletics, run live broadcasts for 30+ varsity games and placed top five at state in both UIL and SkillsUSA film.",
    'Flicks_Focused started as a way to give Melissa families affordable, honest photos, with part of every fee pledged to Engineers Without Borders USA. Today it covers proms, portraits, sports and events across DFW, usually alongside my mentor Trevor.',
    "Away from the camera I study engineering at Texas A&M. It's the same habit either way: care about every detail, and make something people want to keep."
  ]
};

export const STATS = [
  { value: 21, suffix: '', label: 'Films with my credit on YouTube' },
  { value: 30, suffix: '+', label: 'Varsity games broadcast live' },
  { value: 6000, prefix: '$', suffix: '', label: 'Raised through event work' },
  { value: 5, prefix: 'Top ', suffix: '', label: 'UIL & SkillsUSA state film' }
];

const yt = (id, title, meta) => ({ id, title, ...meta });

// Every film below credits Supreet on YouTube (description credits or his own channel),
// or was confirmed by him directly (the four Film Fest 2025 films).
export const FILMS = [
  {
    num: '01',
    id: 'film-fest',
    title: 'MHS Film Fest 2025',
    role: 'Director & lead cinematographer',
    year: '2025',
    kind: 'Short films',
    summary:
      'Four short films for the 2025 Melissa High School Film Fest, from a senior chasing her dreams to a would-be rapper battling his way back home. I directed and led the camera team on all four.',
    films: [
      yt('C-ZTZALnWm4', 'Abby and Allie', { genre: 'Drama', length: '7:15', note: 'A senior tries to follow her dreams, but her friend holds her back.' }),
      yt('xPLOVI_qtlU', 'Straight Outta Melissa', { genre: 'Comedy', length: '7:15', note: 'Kicked out for wanting to rap, a kid enters the school rap battle to prove he can spit bars.' }),
      yt('OPcDrdPWiHo', 'Act of Loneliness', { genre: 'Drama', length: '4:37' }),
      yt('09VjKPW5C0Y', 'Wired Differently', { genre: 'Drama', length: '4:01' })
    ]
  },
  {
    num: '02',
    id: 'hype',
    title: 'Cardinals hype videos',
    role: 'Director & editor',
    year: '2024 – 25',
    kind: 'Sports promos',
    summary:
      'Thirty to sixty seconds to make a season feel huge. I directed, edited or did both for six Melissa Cardinals hype videos across volleyball, cheer, wrestling, tennis and basketball.',
    films: [
      yt('l7vQYZ34Puk', 'Cardinal Volleyball', { genre: 'Directed', length: '0:59' }),
      yt('dXPWUrCAqlc', 'Lady Cardinals Wrestling', { genre: 'Directed & edited', length: '0:30' }),
      yt('lSqYO_d_7H8', 'Cardinals Tennis', { genre: 'Directed & edited', length: '0:30' }),
      yt('dddP-pFjay8', 'Cardinal Cheer', { genre: 'Edited', length: '0:30' }),
      yt('C-Eoy7HBjKY', 'Varsity Boys Basketball', { genre: 'Edited', length: '0:30' }),
      yt('BCjRZN8o61M', 'Lady Cardinals Basketball', { genre: 'Edited', length: '0:30' })
    ]
  },
  {
    num: '03',
    id: 'cte',
    title: 'CTE program promos',
    role: 'Production crew',
    year: '2025',
    kind: 'Commercial series',
    summary:
      'A ten-part promo series for Melissa ISD career and technical education, one spot per program, from welding and law enforcement to fashion design and broadcast.',
    films: [
      yt('T0GzTTxsKG0', 'CTE Promo 24-25', { genre: 'Flagship spot', length: '1:00' }),
      yt('qLlIufvA5jE', 'Welding', { genre: 'Program spot', length: '0:30' }),
      yt('RzwdeQ-oQSs', 'Law Enforcement', { genre: 'Program spot', length: '0:31' }),
      yt('z9Dg_yPT8Oc', 'Audio/Video: Broadcast News & Sports', { genre: 'Program spot', length: '0:30' }),
      yt('bUWxpCxaB2k', 'Audio/Video: Narrative', { genre: 'Program spot', length: '0:30' }),
      yt('jcmqBq0whUg', 'Fashion Design', { genre: 'Program spot', length: '0:30' }),
      yt('DdYxbQ1z7q8', 'Entrepreneurship', { genre: 'Program spot', length: '0:30' }),
      yt('nIHYjT4R5wg', 'Graphic Design', { genre: 'Program spot', length: '0:30' }),
      yt('pqFHD2bFwtk', 'Health Science: Medical Assistant', { genre: 'Program spot', length: '0:30' }),
      yt('VBb7lbXrFNw', 'Health Science: Athletic Training', { genre: 'Program spot', length: '0:30' })
    ]
  },
  {
    num: '04',
    id: 'pitch',
    title: 'Competition films',
    role: 'Producer & presenter',
    year: '2025 – 26',
    kind: 'Pitch & event films',
    summary:
      "Films made to win: a DECA Real World Ready Challenge entry I co-produced, and the VitaSkin pitch I co-presented, which made the Top 100 of the Blue Ocean Entrepreneurship Competition.",
    films: [
      yt('jlr65ngyzAE', 'DECA Real World Ready Challenge', { genre: 'Co-produced', length: '4:57' }),
      yt('U3CbyJYwrC4', 'VitaSkin · Blue Ocean Top 100 pitch', { genre: 'Co-founder pitch', length: '4:57' })
    ]
  }
];

export const FEATURE = {
  id: 'W6JJzQd2vuE',
  title: 'Cardinal Flyby · Nov 7, 2025',
  note: 'Melissa Schools profiled me in their Cardinal Flyby series.'
};

const SET_NOTES = {
  'prom-garden': 'Garden light, stone archways and a lot of bouquets. Group, couple and solo portraits before prom.',
  'prom-blue': 'A lakeside session that ran from golden hour into blue hour and past dark, chasing the last of the light.',
  'prom-door': 'Front-step portraits before the dance: corsages, boutonnieres and the whole group lined up at the door.',
  'prom-night': 'A lakeside prom session shot from blue hour into full dark, lit by flash and string lights.',
  golden: 'One portrait session, one field, one setting sun. Backlight, flare and real smiles.',
  football: 'Media day with Cardinals football: drills, huddles and the quiet looks between reps.',
  'football-camp': 'Summer camp at the new Cardinals stadium: team talks, drills and the reps nobody sees.',
  friday: 'Game-night edits from the sideline: celebrations, black-and-white portraits and the fans.',
  cars: 'A night car meet lit almost entirely by headlights, plus a gas-station series of a classic Bronco.',
  skillsusa: 'Behind the lens at the SkillsUSA Texas state conference: camera crews, stage light and the people in between.',
  travel: 'Yosemite, Big Sur and the Pacific coast on the 90D.',
  stories: 'Small personal projects: a music-video shoot, an abandoned farmhouse, a pool hall, golden-hour silhouettes.'
};

export const PHOTO_SETS = Object.entries(manifest).map(([id, set], index) => ({
  id,
  num: String(index + 5).padStart(2, '0'),
  title: set.title,
  camera: set.cam,
  note: SET_NOTES[id] || '',
  photos: set.photos.map((photo, i) => ({
    src: `/photos/work/${photo.src}`,
    thumb: `/photos/work/${photo.src.replace('.jpg', '-sm.jpg')}`,
    w: photo.w,
    h: photo.h,
    alt: `${set.title}, frame ${i + 1}`
  }))
}));

// A cross-section of the strongest frames for the carousel near the top.
const pick = (set, n) => PHOTO_SETS.find(s => s.id === set).photos[n - 1];
export const SELECTS = [
  ['prom-blue', 1, 'Blue hour', 'Prom · Canon R7'],
  ['football', 1, 'Before the rep', 'Media day · Cardinals football'],
  ['skillsusa', 1, 'Spotlight', 'SkillsUSA Texas · behind the lens'],
  ['golden', 1, 'Golden hour', 'Portrait session'],
  ['cars', 1, 'Headlights', 'Night meet'],
  ['prom-garden', 1, 'Chapel gate', 'Prom · garden hour'],
  ['travel', 2, 'Half Dome', 'Yosemite · Canon 90D'],
  ['prom-blue', 2, 'Lakeside', 'Prom · blue hour']
].map(([set, n, title, subtitle]) => {
  const photo = pick(set, n);
  return { src: photo.src, alt: `${title}: ${subtitle}`, title, subtitle };
});

export const EXPERIENCE = [
  {
    role: 'Founder',
    org: 'Flicks_Focused',
    when: 'Aug 2022 – present',
    points: [
      'Photograph major events, proms and portrait sessions for clients, usually alongside my mentor Trevor, and help run event logistics.',
      'Raised about $6,000 through event work and funding.',
      'Built affordable photo packages for Melissa residents, with part of each fee pledged to Engineers Without Borders USA.'
    ]
  },
  {
    role: 'Audio Video Production Intern',
    org: 'Melissa High School',
    when: 'Aug 2022 – May 2026',
    points: [
      'Ran live-broadcast operations for 30+ varsity games through HUDL.',
      'Built sponsor and college-signing media in the Adobe suite.',
      'Filmed and edited narrative shorts on cinema-grade gear, with top-five finishes at the UIL and SkillsUSA state level.'
    ]
  },
  {
    role: 'Marketing & Engineering Intern',
    org: 'STEMPOWERed',
    when: 'Mar 2024 – Aug 2025',
    points: ['Produced outreach and marketing content for free STEM programs that reach students nationwide.']
  }
];

export const TOOLKIT = [
  { label: 'Cameras', items: ['Canon EOS R7', 'Canon EOS 90D', 'Canon EOS Rebel T3i'] },
  { label: 'Edit & color', items: ['Premiere Pro', 'Lightroom', 'Photoshop', 'After Effects', 'CapCut'] },
  { label: 'Live', items: ['HUDL live broadcast', 'Multi-camera sports'] },
  { label: 'On set', items: ['Directing', 'Cinematography', 'Shot lists', 'Lighting'] }
];

export const SERVICES = [
  {
    text: 'Photography',
    link: '#inquire',
    marquee: 'Proms · Portraits · Sports · Events · Curated gallery',
    image: '/photos/work/prom-garden-01-sm.jpg',
    meta: 'Curated gallery',
    num: '01',
    title: 'Photography',
    body: 'Proms, senior portraits, sports and events: on-site shooting, careful editing and a curated high-resolution gallery that is ready to share.',
    points: ['On-site shooting', 'Professional editing', 'Curated online gallery', 'High-resolution delivery']
  },
  {
    text: 'Videography',
    link: '#inquire',
    marquee: 'Hype videos · Promos · Events · Short films · Color graded',
    image: '/photos/work/skillsusa-01-sm.jpg',
    meta: 'Polished film',
    num: '02',
    title: 'Videography',
    body: 'Hype videos, promos, event films and narrative shorts, from planning and shooting through editing and color grading.',
    points: ['Directing & shooting', 'Multi-camera when needed', 'Edit + color grade', 'Social cut-downs']
  },
  {
    text: 'Consultation',
    link: '#inquire',
    marquee: 'Coverage strategy · Shot lists · Scheduling · No missed moments',
    image: '/photos/work/golden-01-sm.jpg',
    meta: 'Shot lists',
    num: '03',
    title: 'Consultation & planning',
    body: 'We plan together before the day: coverage strategy, shot lists and timing, so no key moment goes uncaptured.',
    points: ['Coverage strategy', 'Shot-list building', 'Timeline & scheduling', 'Day-of coordination']
  }
];

export const PROCESS = [
  { step: '01', title: 'Say hello', body: 'Tell me about your shoot: the date, the place and what matters most to you.' },
  { step: '02', title: 'Plan the coverage', body: 'We build the shot list and timeline together, so the day runs calm.' },
  { step: '03', title: 'Capture the day', body: 'Unobtrusive, story-first coverage, from the quiet candids to the big moments.' },
  { step: '04', title: 'Receive your gallery', body: 'Edited, color-graded photos and film, delivered as a curated gallery to keep and share.' }
];

export const INQUIRY_TYPES = ['Prom / formal', 'Portraits / senior photos', 'Sports / team media', 'Event', 'Promo / commercial video', 'Short film / music video', 'Other'];
