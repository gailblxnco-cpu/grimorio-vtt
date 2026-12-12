export const ALIGNMENTS_2024 = [
  'Legal Bueno',
  'Neutral Bueno',
  'Caótico Bueno',
  'Legal Neutral',
  'Neutral Auténtico',
  'Caótico Neutral',
  'Legal Malvado',
  'Neutral Malvado',
  'Caótico Malvado',
  'Sin alineamiento'
];

export const LIFESTYLES_2024 = [
  { id: 'miserable', name: 'Miserable (Gratis)' },
  { id: 'escualido', name: 'Escuálido (1 PP/día)' },
  { id: 'pobre', name: 'Pobre (2 PP/día)' },
  { id: 'modesto', name: 'Modesto (1 PO/día)' },
  { id: 'acomodado', name: 'Acomodado (2 PO/día)' },
  { id: 'rico', name: 'Rico (4 PO/día)' },
  { id: 'aristocratico', name: 'Aristocrático (10+ PO/día)' }
];

export const NAME_SUGGESTIONS = [
  'Kaelen Sombraplata',
  'Thorek Martillo de Hierro',
  'Lyra Susurro Estelar',
  'Vaelen Cuervo Nocturno',
  'Seraphina Alba Dorada',
  'Bramwell Piel de Roble',
  'Zariel Ceniza Roja',
  'Isolde Marea Alta',
  'Dorian Hojafirme',
  'Nyx Velo de Sombra'
];

export const EQUIPMENT_CATALOG = [
  // ARMAS
  { id: 'espadon', name: 'Espadón', type: 'WEAPON', weight: 6, die: '2d6', stat: 'FUE', notes: 'Marcial, Pesada, A dos manos, Rozar' },
  { id: 'espada_larga', name: 'Espada Larga', type: 'WEAPON', weight: 3, die: '1d8', stat: 'FUE', notes: 'Marcial, Versátil (1d10), Debilitar' },
  { id: 'estoque', name: 'Estoque', type: 'WEAPON', weight: 2, die: '1d8', stat: 'DES', notes: 'Marcial, Sutil, Molestar' },
  { id: 'espada_corta', name: 'Espada Corta', type: 'WEAPON', weight: 2, die: '1d6', stat: 'DES', notes: 'Marcial, Sutil, Ligera, Molestar' },
  { id: 'gran_hacha', name: 'Gran Hacha', type: 'WEAPON', weight: 7, die: '1d12', stat: 'FUE', notes: 'Marcial, Pesada, A dos manos, Hender' },
  { id: 'daga', name: 'Daga', type: 'WEAPON', weight: 1, die: '1d4', stat: 'DES', notes: 'Sencilla, Sutil, Ligera, Arrojadiza (20/60)' },
  { id: 'baston', name: 'Bastón', type: 'WEAPON', weight: 4, die: '1d6', stat: 'FUE', notes: 'Sencilla, Versátil (1d8), Derribar' },
  { id: 'maza', name: 'Maza', type: 'WEAPON', weight: 4, die: '1d6', stat: 'FUE', notes: 'Sencilla, Contundente, Debilitar' },
  { id: 'arco_largo', name: 'Arco Largo', type: 'WEAPON', weight: 2, die: '1d8', stat: 'DES', notes: 'Marcial, A dos manos, Alcance 150/600, Ralentizar' },
  { id: 'arco_corto', name: 'Arco Corto', type: 'WEAPON', weight: 2, die: '1d6', stat: 'DES', notes: 'Sencilla, A dos manos, Alcance 80/320, Molestar' },

  // ARMADURAS Y ESCUDOS
  { id: 'armadura_cuero', name: 'Armadura de Cuero', type: 'ARMOR', weight: 10, baseAC: 11, dexCap: null, notes: 'Armadura ligera (11 + mod. DES)' },
  { id: 'cuero_tachonado', name: 'Cuero Tachonado', type: 'ARMOR', weight: 13, baseAC: 12, dexCap: null, notes: 'Armadura ligera (12 + mod. DES)' },
  { id: 'camisote_mallas', name: 'Camisote de Mallas', type: 'ARMOR', weight: 20, baseAC: 13, dexCap: 2, notes: 'Armadura media (13 + DES máx. +2)' },
  { id: 'cota_escamas', name: 'Cota de Escamas', type: 'ARMOR', weight: 45, baseAC: 14, dexCap: 2, notes: 'Armadura media (14 + DES máx. +2, Desventaja Sigilo)' },
  { id: 'coraza', name: 'Coraza', type: 'ARMOR', weight: 20, baseAC: 14, dexCap: 2, notes: 'Armadura media (14 + DES máx. +2)' },
  { id: 'cota_mallas', name: 'Cota de Mallas', type: 'ARMOR', weight: 55, baseAC: 16, dexCap: 0, notes: 'Armadura pesada (CA 16, Req. FUE 13)' },
  { id: 'armadura_placas', name: 'Armadura de Placas', type: 'ARMOR', weight: 65, baseAC: 18, dexCap: 0, notes: 'Armadura pesada (CA 18, Req. FUE 15)' },
  { id: 'escudo', name: 'Escudo', type: 'SHIELD', weight: 6, acBonus: 2, notes: '+2 a la Clase de Armadura' },

  // POCIONES, ANILLOS Y EQUIPO
  { id: 'pocion_curacion', name: 'Poción de Curación', type: 'POTION', weight: 0.5, notes: 'Recupera 2d4 + 2 Puntos de Golpe' },
  { id: 'fuego_alquimista', name: 'Fuego de Alquimista (frasco)', type: 'POTION', weight: 1, notes: '1d4 daño de fuego continuo al impactar' },
  { id: 'anillo_proteccion', name: 'Anillo de Protección', type: 'RING', weight: 0, notes: '+1 a CA y Tiradas de Salvación (Sintonía)' },
  { id: 'paquete_explorador', name: 'Paquete de Explorador', type: 'OTHER', weight: 59, notes: 'Mochila, saco de dormir, raciones (10 días), antorchas, cuerda' },
  { id: 'herramientas_ladron', name: 'Herramientas de Ladrón', type: 'OTHER', weight: 1, notes: 'Ganzúas, espejo pequeño, tijeras y alicates' },
  { id: 'foco_arcano', name: 'Foco Arcano (Cristal)', type: 'WAND', weight: 1, notes: 'Sustituye componentes materiales sin coste' },
  { id: 'simbolo_sagrado', name: 'Símbolo Sagrado (Amuleto)', type: 'WONDROUS', weight: 1, notes: 'Canalizador divino para Clérigo o Paladín' },
  { id: 'pergamino_escudo', name: 'Pergamino de Escudo (Nv. 1)', type: 'SCROLL', weight: 0, notes: 'Reacción: +5 a CA hasta el inicio de tu siguiente turno' }
];