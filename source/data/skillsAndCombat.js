export const SKILLS_2024 = [
  { id: 'acrobacias', name: 'Acrobacias', stat: 'DES' },
  { id: 'atletismo', name: 'Atletismo', stat: 'FUE' },
  { id: 'conocimiento_arcano', name: 'Conocimiento Arcano', stat: 'INT' },
  { id: 'engano', name: 'Engaño', stat: 'CAR' },
  { id: 'historia', name: 'Historia', stat: 'INT' },
  { id: 'interpretacion', name: 'Interpretación', stat: 'CAR' },
  { id: 'intimidacion', name: 'Intimidación', stat: 'CAR' },
  { id: 'investigacion', name: 'Investigación', stat: 'INT' },
  { id: 'juego_manos', name: 'Juego de Manos', stat: 'DES' },
  { id: 'medicina', name: 'Medicina', stat: 'SAB' },
  { id: 'naturaleza', name: 'Naturaleza', stat: 'INT' },
  { id: 'percepcion', name: 'Percepción', stat: 'SAB' },
  { id: 'perspicacia', name: 'Perspicacia', stat: 'SAB' },
  { id: 'persuasion', name: 'Persuasión', stat: 'CAR' },
  { id: 'religion', name: 'Religión', stat: 'INT' },
  { id: 'sigilo', name: 'Sigilo', stat: 'DES' },
  { id: 'supervivencia', name: 'Supervivencia', stat: 'SAB' },
  { id: 'trato_animales', name: 'Trato con Animales', stat: 'SAB' }
];

export const DEFAULT_CLASS_LOADOUT = {
  barbaro: { acBase: 10, acUnarmoredStat: 'CON', weapon: { name: 'Gran Hacha', die: '1d12', stat: 'FUE', notes: 'Pesada, A dos manos, Hender' }, armorProf: 'Armadura ligera, media y escudos', weaponProf: 'Armas sencillas y marciales' },
  bardo: { acBase: 11, weapon: { name: 'Estoque', die: '1d8', stat: 'DES', notes: 'Sutil, Molestar' }, armorProf: 'Armadura ligera', weaponProf: 'Armas sencillas' },
  brujo: { acBase: 11, weapon: { name: 'Daga / Descarga Sobrenatural', die: '1d10', stat: 'CAR', notes: 'Alcance 120 pies, Fuerza' }, armorProf: 'Armadura ligera', weaponProf: 'Armas sencillas' },
  clerigo: { acBase: 16, fixedAC: 16, weapon: { name: 'Maza', die: '1d6', stat: 'FUE', notes: 'Contundente, Debilitar' }, armorProf: 'Armadura ligera, media y escudos', weaponProf: 'Armas sencillas' },
  druida: { acBase: 11, weapon: { name: 'Bastón (Garrote)', die: '1d8', stat: 'SAB', notes: 'Versátil, Derribar' }, armorProf: 'Armadura ligera y escudos', weaponProf: 'Armas sencillas' },
  explorador: { acBase: 12, weapon: { name: 'Arco Largo', die: '1d8', stat: 'DES', notes: 'Alcance 150/600, Ralentizar' }, armorProf: 'Armadura ligera, media y escudos', weaponProf: 'Armas sencillas y marciales' },
  guerrero: { acBase: 16, fixedAC: 16, weapon: { name: 'Espadón', die: '2d6', stat: 'FUE', notes: 'Marcial, Pesada, A dos manos, Rozar' }, armorProf: 'Todas las armaduras y escudos', weaponProf: 'Armas sencillas y marciales' },
  hechicero: { acBase: 10, weapon: { name: 'Daga', die: '1d4', stat: 'DES', notes: 'Sutil, Ligera, Arrojadiza' }, armorProf: 'Ninguna', weaponProf: 'Armas sencillas' },
  mago: { acBase: 10, weapon: { name: 'Bastón Arcano', die: '1d6', stat: 'FUE', notes: 'Versátil, Derribar' }, armorProf: 'Ninguna', weaponProf: 'Armas sencillas' },
  monje: { acBase: 10, acUnarmoredStat: 'SAB', weapon: { name: 'Golpe Desarmado', die: '1d6', stat: 'DES', notes: 'Artes marciales, Agarrar o Empujar' }, armorProf: 'Ninguna', weaponProf: 'Armas sencillas y marciales ligeras' },
  paladin: { acBase: 16, fixedAC: 16, weapon: { name: 'Espada Larga', die: '1d8', stat: 'FUE', notes: 'Versátil (1d10), Debilitar' }, armorProf: 'Todas las armaduras y escudos', weaponProf: 'Armas sencillas y marciales' },
  picaro: { acBase: 11, weapon: { name: 'Espada Corta', die: '1d6', stat: 'DES', notes: 'Sutil, Ligera, Molestar' }, armorProf: 'Armadura ligera', weaponProf: 'Armas sencillas y marciales sutiles/ligeras' }
};