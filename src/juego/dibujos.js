const COLORES = {
  a: "#ffc53d",
  A: "#c48a08",
  b: "#6b4428",
  B: "#472c1b",
  c: "#f3e7cf",
  C: "#cdbb95",
  e: "#8a9099",
  E: "#5d636d",
  g: "#c3ccd6",
  h: "#4a2c22",
  j: "#33426b",
  J: "#263252",
  k: "#1b1a17",
  l: "#8a63c4",
  m: "#6fd3d8",
  M: "#2f8f9b",
  n: "#7fbf4a",
  p: "#5f3d95",
  P: "#432a6d",
  r: "#d92324",
  R: "#9c1213",
  s: "#efb488",
  S: "#c98a5e",
  t: "#1f767b",
  T: "#14545a",
  u: "#b06a35",
  v: "#3f8f45",
  V: "#2a6a38",
  w: "#ffffff",
};

const CONTORNO = "#15120f";

const CUERPOS = {
  frente: `
.....hhhhhh
...hhhhhhhhhh
..hhhhhhhhhhhh
..hhhhhhhhhhhh
..rrrrrrrrrrrrrr
..hhsssssssshh.rr
..hskssssssksh..r
..ssksssssskss
...ssssSSssss
....ssssssss
...tttcccctTt
..ttttcccctTTt
..tttTcccctTTt
..sstTcccctTss
....BBBaaBBB`,
  espalda: `
.....hhhhhh
...hhhhhhhhhh
..hhhhhhhhhhhh
..hhhhhhhhhhhh
..rrrrrrrrrrrr
..hhhhhrrhhhhh
..hhhhrrhrhhhh
..hhhhrhhrhhhh
...hhhhhhhhhh
....hhhhhhhh
...tttttttttt
..tttttTTttttt
..tttttTTttttt
..ssttttttttss
....BBBBBBBB`,
  lado: `
.....hhhhhh
...hhhhhhhhh
..hhhhhhhhhhh
..hhhhhhhhhhh
.rrrrrrrrrrrr
rrhhhhhssssss
r.hhhhsssskss
..hhhhsssskss
...hhhsssssS
....sssssss
....tttccc
...ttttTcc
...tttTTcc
...tttssTc
....BBBBaa`,
  triunfo: `
.....hhhhhh
...hhhhhhhhhh.ss
..hhhhhhhhhhhhss
..hhhhhhhhhhhhtt
..rrrrrrrrrrrrtt
..hhsssssssshhtt
..hskssssssksttt
..sskssssssksttt
...ssswwwwssstt
....sssssssstt
...tttcccctTt
..ttttcccctTT
..tttTcccctTT
..sstTcccctT
....BBBaaBBB`,
};

const PIERNAS = {
  juntas: `
....jjjjjjjj
....jjj..jjj
....bbb..bbb
....bbb..bbb`,
  izquierda: `
....jjjjjjjj
....jjj..jjj
....bbb..bbb
....bbb`,
  derecha: `
....jjjjjjjj
....jjj..jjj
....bbb..bbb
.........bbb`,
  perfil: `
....jjjjjj
....jjjjjj
....bbbbbb
....bbbbbbb`,
  zancada: `
....jjjjjjj
...jjj..jjj
..bbb...bbbb
..bb....bbbb`,
};

const POSES = {
  abajo: ["frente", "juntas"],
  abajo1: ["frente", "izquierda"],
  abajo2: ["frente", "derecha"],
  arriba: ["espalda", "juntas"],
  arriba1: ["espalda", "izquierda"],
  arriba2: ["espalda", "derecha"],
  lado: ["lado", "perfil"],
  lado1: ["lado", "zancada"],
  lado2: ["lado", "perfil"],
  triunfo: ["triunfo", "juntas"],
};

const DIBUJOS = {
  espada: `
..w
.wwg
.wwg
.wwg
.wwg
.wwg
.wwg
.wwg
rarar
..b
..b`,
  mago: `
..........pp
.........pppp
........pplpp
........plppp.....rr
.......pplpppp...rwrr
.......plpppppp..rrrr
......pplaappppp..rr
......plaapppppp..gE
......pplaappppp..gE
.....aaaaaaaaaaaa.gE
..PPPPPPPPPPPPPPPPgE
.PPPPPPPPPPPPPPPPPgEP
......SSSSSSSSSS..gE
.....sswwwsswwwss.gE
.....ssskssssksss.gE
.....ssskssssksss.gE
......ssssSSssss..gE
.....wwwwwwwwwwww.gE
.....cwwwwkkwwwwc.gE
....pcwwwwwwwwwwcpgE
...ppcwwwwwwwwwwcpsss
..pppcwwwwwwwwwwcpsss
.ppPppcwwwwwwwwcppsss
.sssPppcwwwwwwcppp.gE
.sss.pppcwwwwcpPp..gE
.....plppcwwcpppP..gE
....pplpppccpppppP.gE
....plppppppppppPp.gE
...ppplpppppppPpppPgE
...aaaaaaaaaaaaaaaagE`,
  arbol: `
.....nnnnn
...nnnnnvvvv
..nnnvvnnvvvv
.nnvvvvvvvvvvV
.nvvnnvvvvvVvV
nnvnvvvvnvvvVVV
nvvvvvvnvvvvvVV
vvvvVvvvvvVvvVV
.vvvvvVVvvvvVVV
.VvvVvvvvVVvVV
..VVVVVVVVVVV
....VVbbBVV
......bbB
......bbB
.....bbbBB`,
  casa: `
...........ee
....rrrrrrreeR
...rrRrrrRrrrRR
..rrrrrrrrrrrRRR
.rrRrrrRrrrRrrRRR
rrrrrrrrrrrrrrRRRR
.cccccccccccccccC
.cbbbcccccccaaacC
.cbaacccbbccaaacC
.caaacccbBccaaacC
.cccccccbBcccccCC
.cccccccbBccccCCC`,
  cristal: `
.......m
......mmM
......wmM
..m...wmM..m
.wmM..wmM.wmM
.wmM.wmmMMwmM
.wmMMwmmMMwmM
..wmMwmmMwmMM
..EwmwmmMmMEE
.EEEEmmMMEEEEE
EEeEEEEEEEEeEEE`,
  pino: `
.......w
......www
.....wwwgg
.....wVVVV
....wwwwVVg
...wwVVVVgg
...VVVVVVVV
..wwwwVVVggg
.wwwVVVVVVggg
.VVVVVVVVVVVV
wwwwwVVVVVgggg
VVVVVVVVVVVVVVV
......bbB
......bbB`,
  cactus: `
......nvv
......nvV
..n...nvV
.nvV..nvV..n
.nvV..nvV.nvV
.nvV..nvV.nvV
.nvvvvnvV.nvV
..VvvvnvVvvvV
......nvVvvV
......nvV
......nvV
......nvV
....CCnvVCC`,
  palmera: `
...nnn...nnn
.nnvvvn.nvvvn
nvvvVvvnvvVVvv
vV.nnvvvvvnn.VV
V.nvvVuuVvvvn.V
.nvV.uubu.VvvV
.vV..ub...bu.V
.V...bu
.....ub
.....bub
......ub
......bu
......ubu
.......bu
......uubB`,
  columna: `
..gggggggggg
..geeeeeeeeE
...geeeeeeE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geEeEeEE
...geeeeeeE
..geeeeeeeeE
..EEEEEEEEEE`,
  estante: `
uuuuuuuuuuuuuuuu
ubbbbbbbbbbbbbbB
ubrratttppccvvbB
ubrrattt.pccvvbB
ubrrattt.pccvvbB
uuuuuuuuuuuuuuuB
ubbbbbbbbbbbbbbB
ubccvvrrraalltbB
ubccvvr.raallttB
ubccvvr.raallttB
uuuuuuuuuuuuuuuB
ubbbbbbbbbbbbbbB
ubttaapprrccvvbB
ubttaapprrccvvbB
uBBBBBBBBBBBBBBB`,
  cofre: `
...uuuuuuuuuuuuuu
..uuubbuuuuuubbuub
.uuubbuuuuuuuubbuub
.aaaaaaaaaaaaaaaaaA
.ubbbbbbbaaabbbbbbB
.aaaaaaaaakaaaaaaaA
.uuuuuuuuakauuuuuuB
.uubuuuuuaaauuuubuB
.uubuuuuuuuuuuuubuB
.aaaaaaaaaaaaaaaaaA
.BBBBBBBBBBBBBBBBBB`,
  cofreAbierto: `
...bbbbbbbbbbbbbb
..bBBBBBBBBBBBBBBb
.bBBBBBBBBBBBBBBBBb
.aaaaaaaaaaaaaaaaaA
.kkawwaakwaakawaakk
.kawaaawwaaawaaawak
.aaaaaaaaaaaaaaaaaA
.uuuuuuuuakauuuuuuB
.uubuuuuuaaauuuubuB
.uubuuuuuuuuuuuubuB
.aaaaaaaaaaaaaaaaaA
.BBBBBBBBBBBBBBBBBB`,
  monitor: `
kkkkkkkkkkkkk
kmmmmmmmmmmMk
kmwwmmmmmmmMk
kmwmmmmmmmMMk
kmmmmmmmmMMMk
kmmmmmmMMMMMk
kkkkkkkkkkkkk
.....kkk
...kkkkkkk`,
  mando: `
..kkk...kkk
.kkkkkkkkkkk
kkgkkkkkkkakk
kgggkkkkkrkmk
kkgkkkkkkkvkk
kkkkkEkEkkkkk
kkkkkkkkkkkkk
kkkk.....kkkk
.kk.......kk`,
  mandoClaro: `
...kkk.....kkk
..kwwwkkkkkwwwk
.kwwwmwwwwwmwwwk
.kwkwmwwwwwmwEwk
kwkkkmwwwwwmEwEwk
kwwkwkkkkkkkwEwwk
kwwwkkekkkekkwwwk
kwwwkeEekeEekwwwk
kgwwkkekkkekkwwgk
kgwwwkkkkkkkwwwgk
kgwwk.......kwwgk
.kgk.........kgk
..k...........k`,
  portatil: `
.kkkkkkkkkkkkk
kMkmmmmmmmmkrk
kwkmwwmmmmmkak
kMkmwmmmmmmkrk
kMkmmmmmmmMkrk
kgkmmmmmmMMkgk
kMkmmmmmMMMkrk
.kkkkkkkkkkkkk`,
  persona: `
....kkkk
...kssssk
...kssssk
...kssssk
....kkkk
..krrrrrrk
.krrrrrrrrk
.krrrrrrrrk
.kkkkkkkkkk`,
  sillon: `
..kkkkkkkkk
.krrrrkrrrrk
.krrrrkrrrrk
kkrrrrkrrrrkk
krkkkkkkkkkrk
krkRRRkRRRkrk
krrrrrrrrrrrk
kkkkkkkkkkkkk
.kk.......kk`,
  mundo: `
....kkkkk
..kkmmvvmkk
.kmmvvvvvmmk
.kmvvvvvmmmk
kmmmvvvmmmmmk
kmmmmvmmmvvmk
kmmmmmmmvvvvk
.kmmvmmmmvvk
.kmvvvmmmvmk
..kkvvmmmkk
....kkkkk`,
  espadas: `
kk.......kk
kgkk...kkgk
.kwgk.kgwk
..kwgkgwk
...kwgwk
...kgwgk
kk.kgkwgk.kk
.kakgk.kwkak
..kak...kak
.kkkak.kakkk
kkk.k...k.kkk`,
  libro: `
kkkkkk.kkkkkk
kccccckccccck
kcCCCckcCCCck
kccccckccccck
kcCCCckcCCCck
kccccckccccck
kcCCCckcCCCck
kccccckccccck
kkkkkkkkkkkkk
.....kkk`,
  brujula: `
....kkkkk
..kkaaaaakk
.kaacccrcaak
.kaccccrccak
kaccccrrcccak
kacccckkcccak
kacccggccccak
.kaccgccccak
.kaacgcccaak
..kkaaaaakk
....kkkkk`,
  foco: `
...kkkkk
..kaaaaak
.kaawaaaak
.kawaaaaak
.kaaaaaaak
..kaaaaak
...kaaak
...kgggk
...kgggk
....kkk`,
  taza: `
...g...g
....g...g
...g...g
kkkkkkkkkk
kccccccccckkk
kccccccccck.k
kccccccccck.k
kcccccccckkkk
.kccccccck
..kkkkkkk`,
  balanza: `
.....kkk
.kkkkkakkkkkk
.k....k....k
k.k...k...k.k
k.k...k...k.k
kaaak.k.kaaak
.kkk..k..kkk
......k
....kkkkk
...kkkkkkk`,
  calavera: `
..kkkkkkk
.kcccccccck
kcccccccccck
kckkcccckkck
kckkkcckkkck
kccccccccccck
.kcccckccck
..kckckckk
..kckckck
...kkkkk`,
  reloj: `
....kkk
.....k...kk
...kkkkk.kk
..kcccccckk
.kcccckccck
.kcccckccck
.kcccckkkck
.kccccccccck
..kccccccck
...kkkkkk`,
  calendario: `
..kk.....kk
kkkkkkkkkkkkk
krrrrrrrrrrrk
kkkkkkkkkkkkk
kcccccccccccck
kckkckkckkcck
kcccccccccccck
kckkckkcrrcck
kcccccccccccck
kkkkkkkkkkkkk`,
  estrella: `
......k
.....kak
.....kak
....kaaak
kkkkkaaakkkkk
kaaawaaaaaaak
.kkaaaaaaakk
...kaaaaak
...kaaaaak
..kaakkkaak
..kkk...kkk`,
  castillo: `
kkk.kkk.kkk
kekkkekkkek
kegegegegek
kegggggggek
.kgggggggk
.kggkkkggk
.kgkbbbkgk
.kgkbbbkgk
.kgkbbbkgk
.kkkkkkkkk`,
  cohete: `
.....kk
....krrk
...krrrrk
...kcccck
...kcmmck
...kcmmck
..kkcccckk
.krkcccckrk
.krkcccckrk
.kkkkkkkkkk
....kaak
.....kk`,
  ciudad: `
.....kkkkk
.....kgggk
kkkk.kgagk
keekkkgggkkkk
kaekekgagkeek
keekekgggkaek
kaekekgagkeek
keekekgggkaek
kaekekgagkeek
kkkkkkkkkkkkk`,
  paleta: `
...kkkkkkk
..kccccccckk
.kcrrccaaccck
.kcrrccaacck
kccccccccccck
kcvvccccckkck
kcvvccccck.kk
kcccmmccckk
.kccmmcccccck
..kkccccccck
....kkkkkkk`,
  moneda: `
...kkkkk
..kaaaaak
.kaawwaaAk
kaawaaaaaAk
kaawaaaaaAk
kaawaaaaaAk
kaaaaaaaaAk
.kaaaaaAAk
..kAAAAAk
...kkkkk`,
  monedas: `
......kkkkk
.....kaaaaAk
.....kkkkkkk
.....kaaaaAk
kkkkkkkkkkkk
kaaaaAkaaaAk
kkkkkkkkkkkk
kaaaaAkaaaAk
kkkkkkkkkkkk
kaaaaAkaaaAk
kkkkkkkkkkkk`,
  gema: `
..kkkkkkkkk
.kmmwmmmMMMk
kmmwmmmmmMMMk
kkkkkkkkkkkkk
.kwmkmmMkMMk
..kmkmmMkMk
...kmkmkMk
....kmmMk
.....kMk
......k`,
};

const CON_CONTORNO = [
  ...Object.keys(POSES),
  "espada",
  "mago",
  "arbol",
  "casa",
  "pino",
  "cactus",
  "palmera",
  "estante",
  "cofre",
  "cofreAbierto",
];

const hechos = new Map();

const armar = (nombre) => {
  const [cuerpo, piernas] = POSES[nombre] ?? [];
  const texto = cuerpo ? CUERPOS[cuerpo] + PIERNAS[piernas] : DIBUJOS[nombre];
  const filas = texto.slice(1).split("\n");
  const borde = CON_CONTORNO.includes(nombre) ? 1 : 0;
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.max(...filas.map((fila) => fila.length)) + borde * 2;
  lienzo.height = filas.length + borde * 2;
  const pincel = lienzo.getContext("2d");

  const recorrer = (dibujar) =>
    filas.forEach((fila, y) =>
      [...fila].forEach((letra, x) => COLORES[letra] && dibujar(x + borde, y + borde, COLORES[letra]))
    );

  if (borde) {
    pincel.fillStyle = CONTORNO;
    recorrer((x, y) => {
      pincel.fillRect(x - 1, y, 3, 1);
      pincel.fillRect(x, y - 1, 1, 3);
    });
  }
  recorrer((x, y, color) => {
    pincel.fillStyle = color;
    pincel.fillRect(x, y, 1, 1);
  });
  return lienzo;
};

export const dibujo = (nombre) => {
  if (!hechos.has(nombre)) hechos.set(nombre, armar(nombre));
  return hechos.get(nombre);
};

// Apoya el dibujo en (x, y): el punto medio de su base
export const apoyar = (pincel, nombre, x, y, espejo = false) => {
  const imagen = dibujo(nombre);
  pincel.save();
  pincel.translate(Math.round(x), Math.round(y - imagen.height));
  if (espejo) pincel.scale(-1, 1);
  pincel.drawImage(imagen, -Math.floor(imagen.width / 2), 0);
  pincel.restore();
};
