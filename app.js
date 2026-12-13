'use strict';
const express = require('express');
const path = require('path');

const PORT = process.env.PORT || 8000;

// ---- catalog (mirrors public/app.js TITLES) ----
const TITLES = [
  {id:'dune2',title:'Dune: Part Two',type:'movie',year:2024,dur:'2h 46m',mins:166,age:'PG-13',match:98,rating:8.5,genres:['Sci-Fi','Adventure','Action'],cast:['Timothée Chalamet','Zendaya','Rebecca Ferguson']},
  {id:'oppenheimer',title:'Oppenheimer',type:'movie',year:2023,dur:'3h 0m',mins:180,age:'R',match:96,rating:8.3,genres:['Drama','History','Thriller'],cast:['Cillian Murphy','Emily Blunt','Matt Damon']},
  {id:'johnwick4',title:'John Wick: Chapter 4',type:'movie',year:2023,dur:'2h 49m',mins:169,age:'R',match:94,rating:7.7,genres:['Action','Thriller','Crime'],cast:['Keanu Reeves','Donnie Yen','Bill Skarsgård']},
  {id:'spiderverse',title:'Spider-Man: Across the Spider-Verse',type:'movie',year:2023,dur:'2h 20m',mins:140,age:'PG',match:97,rating:8.6,genres:['Animation','Action','Adventure'],cast:['Shameik Moore','Hailee Steinfeld','Oscar Isaac']},
  {id:'interstellar',title:'Interstellar',type:'movie',year:2014,dur:'2h 49m',mins:169,age:'PG-13',match:98,rating:8.7,genres:['Sci-Fi','Drama','Adventure'],cast:['Matthew McConaughey','Anne Hathaway','Jessica Chastain']},
  {id:'inception',title:'Inception',type:'movie',year:2010,dur:'2h 28m',mins:148,age:'PG-13',match:97,rating:8.8,genres:['Sci-Fi','Action','Thriller'],cast:['Leonardo DiCaprio','Joseph Gordon-Levitt','Elliot Page']},
  {id:'darkknight',title:'The Dark Knight',type:'movie',year:2008,dur:'2h 32m',mins:152,age:'PG-13',match:99,rating:9.0,genres:['Action','Crime','Drama'],cast:['Christian Bale','Heath Ledger','Aaron Eckhart']},
  {id:'endgame',title:'Avengers: Endgame',type:'movie',year:2019,dur:'3h 1m',mins:181,age:'PG-13',match:95,rating:8.4,genres:['Action','Adventure','Drama'],cast:['Robert Downey Jr.','Chris Evans','Scarlett Johansson']},
  {id:'joker',title:'Joker',type:'movie',year:2019,dur:'2h 2m',mins:122,age:'R',match:93,rating:8.4,genres:['Crime','Drama','Thriller'],cast:['Joaquin Phoenix','Robert De Niro','Zazie Beetz']},
  {id:'parasite',title:'Parasite',type:'movie',year:2019,dur:'2h 12m',mins:132,age:'R',match:96,rating:8.5,genres:['Thriller','Drama','Comedy'],cast:['Song Kang-ho','Lee Sun-kyun','Cho Yeo-jeong']},
  {id:'rrr',title:'RRR',type:'movie',year:2022,dur:'3h 7m',mins:187,age:'PG-13',match:97,rating:7.8,genres:['Action','Drama'],cast:['N. T. Rama Rao Jr.','Ram Charan','Alia Bhatt']},
  {id:'strangerthings',title:'Stranger Things',type:'tv',year:2016,dur:'5 Seasons',mins:51,age:'TV-14',match:98,rating:8.6,genres:['Sci-Fi','Drama','Horror'],cast:['Millie Bobby Brown','Finn Wolfhard','David Harbour']},
  {id:'moneyheist',title:'Money Heist',type:'tv',year:2017,dur:'5 Parts',mins:50,age:'TV-MA',match:95,rating:8.2,genres:['Crime','Drama','Thriller'],cast:['Úrsula Corberó','Álvaro Morte','Pedro Alonso']},
  {id:'squidgame',title:'Squid Game',type:'tv',year:2021,dur:'3 Seasons',mins:55,age:'TV-MA',match:96,rating:8.0,genres:['Thriller','Drama','Action'],cast:['Lee Jung-jae','Park Hae-soo','Jung Ho-yeon']},
  {id:'witcher',title:'The Witcher',type:'tv',year:2019,dur:'4 Seasons',mins:60,age:'TV-MA',match:92,rating:8.0,genres:['Fantasy','Action','Drama'],cast:['Henry Cavill','Anya Chalotra','Freya Allan']},
  {id:'peakyblinders',title:'Peaky Blinders',type:'tv',year:2013,dur:'6 Seasons',mins:60,age:'TV-MA',match:97,rating:8.8,genres:['Crime','Drama'],cast:['Cillian Murphy','Tom Hardy','Helen McCrory']}
];

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer'
  });
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

// ---- routes ----
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));

app.get('/api/meta', (req, res) => res.json({
  name: 'netflix', version: '1.0.0', status: 'ok',
  runtime: 'Node.js ' + process.version,
  region: process.env.AWS_REGION || 'local',
  uptime: Math.round(process.uptime())
}));

app.get('/api/titles', (req, res) => {
  let list = TITLES;
  const { type, genre, q } = req.query;
  if (type) list = list.filter(t => t.type === type);
  if (genre) list = list.filter(t => t.genres.some(g => g.toLowerCase() === String(genre).toLowerCase()));
  if (q) list = list.filter(t => t.title.toLowerCase().includes(String(q).toLowerCase()));
  res.json(list);
});

app.get('/api/titles/:id', (req, res) => {
  const title = TITLES.find(t => t.id === req.params.id);
  if (!title) return res.status(404).json({ error: 'not found' });
  res.json(title);
});

app.get('/api/stats', (req, res) => {
  const movies = TITLES.filter(t => t.type === 'movie').length;
  const avg = TITLES.reduce((a, t) => a + t.rating, 0) / TITLES.length;
  res.json({
    total: TITLES.length,
    movies,
    tvShows: TITLES.length - movies,
    averageRating: Math.round(avg * 10) / 10,
    topRated: [...TITLES].sort((a, b) => b.rating - a.rating)[0].title
  });
});

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));

if (require.main === module) {
  const server = app.listen(PORT, '0.0.0.0', () => console.log(`Netflix listening on :${PORT}`));
  process.on('SIGTERM', () => server.close(() => process.exit(0))); // ECS sends SIGTERM on deploy
}

module.exports = { app, TITLES };
