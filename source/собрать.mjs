// собрать.mjs — склеивает части/ в одну игру «Тайна-отеля-Полтергейстовых.html» и вставляет общие куски
// Планеты игр (панель «в лобби», онлайн, аудиосубтитры) из ../Игры Марка/общее. Правим части → node собрать.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const ч = readdirSync('части').sort();
let html = ч.map(f => readFileSync('части/' + f, 'utf8')).join('\n');
const общее = ['панель.html', 'сеть.html', 'голос.html'].map(f => readFileSync('общее/' + f, 'utf8')).join('\n');
html = html.replace(/<\/body>/i, общее + '\n</body>');
writeFileSync('Тайна-отеля-Полтергейстовых.html', html);
console.log('✅ собрано из', ч.length, 'частей + общая панель Планеты игр');
