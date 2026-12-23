// https://observablehq.com/@jmj11/estat-actual-mapa@303
function _1(md){return(
md`# Estat Actual, mapa`
)}

function _2(md){return(
md`## Variables i Constants globals`
)}

function _dadesTotals(){return(
fetch(
  "https://analisi.transparenciacatalunya.cat/resource/gn9e-3qhr.json?$order=dia DESC&$limit=1000"
).then((response) => response.json())
)}

function _dadesTotalsGrafica(dadesTotals,mapaDades){return(
dadesTotals.map(mapaDades)
)}

function _llistaEstacions(llistaCompletaEstacions){return(
llistaCompletaEstacions()
)}

function _llistaEstacionsL(llistaCompletaEstacionsL){return(
llistaCompletaEstacionsL()
)}

function _ultimDia(dadesTotalsGrafica){return(
dadesTotalsGrafica[0].Dia
)}

function _primerDia(dadesTotalsGrafica){return(
dadesTotalsGrafica[dadesTotalsGrafica.length - 1].Dia
)}

function _9(md){return(
md`## Funcions per Manipular i Processar Dades`
)}

function _mapaDades(){return(
function mapaDades(dato) {
  return {
    Dia: new Date(dato.dia),
    Estacio: dato.estaci.slice(15),
    EstacioL: dato.estaci,
    Nivell_Absolut: parseFloat(dato.nivell_absolut),
    Percentatge: parseFloat(dato.percentatge_volum_embassat),
    Volum_Embassat: parseFloat(dato.volum_embassat),
    Volum_Total:
      (parseFloat(dato.volum_embassat) /
        parseFloat(dato.percentatge_volum_embassat)) *
      100
  };
}
)}

function _llistaCompletaEstacions(dadesTotalsGrafica){return(
function llistaCompletaEstacions() {
  var llistaEmbassaments = [];
  dadesTotalsGrafica.forEach(function (embassament) {
    if (llistaEmbassaments.indexOf(embassament.Estacio) == -1) {
      llistaEmbassaments.push(embassament.Estacio);
    }
  });
  return llistaEmbassaments;
}
)}

function _llistaCompletaEstacionsL(dadesTotalsGrafica){return(
function llistaCompletaEstacionsL() {
  var llistaEmbassaments = [];
  dadesTotalsGrafica.forEach(function (embassament) {
    if (llistaEmbassaments.indexOf(embassament.EstacioL) == -1) {
      llistaEmbassaments.push(embassament.EstacioL);
    }
  });
  return llistaEmbassaments;
}
)}

function _igualDia(){return(
function igualDia(data1, data2) {
  return (
    data1.getFullYear() == data2.getFullYear() &&
    data1.getMonth() == data2.getMonth() &&
    data1.getDate() == data2.getDate()
  );
}
)}

function _llistaDadesUltimDia(dadesTotalsGrafica,igualDia){return(
dadesTotalsGrafica.filter(function (embassament) {
  return igualDia(embassament.Dia, dadesTotalsGrafica[0].Dia);
})
)}

function _difDataHores(){return(
function difDataHores(data1, data2) {
  return (data1.valueOf() - data2.valueOf()) / (1000 * 60 * 60);
}
)}

function _diferenciaHores(difDataHores,ultimDia){return(
function diferenciaHores(hores) {
  return function (embassament) {
    return difDataHores(ultimDia, embassament.Dia) <= hores;
  };
}
)}

function _filtraEstacio(){return(
function filtraEstacio(estacio) {
  return function (embassament) {
    return estacio === embassament.Estacio;
  };
}
)}

function _suma(){return(
function suma(array) {
  function plus(a, b) {
    return a + b;
  }
  return array.reduce(plus);
}
)}

function _volum(){return(
function volum(embassament) {
  return embassament.Volum_Embassat;
}
)}

function _percentatge(){return(
function percentatge(embassament) {
  return embassament.Percentatge;
}
)}

function _volumTotal(){return(
function volumTotal(embassament) {
  return embassament.Volum_Total;
}
)}

function _average(){return(
function average(array) {
  function plus(a, b) {
    return a + b;
  }
  return array.reduce(plus) / array.length;
}
)}

function _23(md){return(
md`## Càlculs Totals`
)}

function _totalVolum(suma,llistaDadesUltimDia,volum){return(
suma(llistaDadesUltimDia.map(volum))
)}

function _capacitatTotal(suma,llistaDadesUltimDia,volumTotal){return(
suma(llistaDadesUltimDia.map(volumTotal))
)}

function _totalVolumEmbassat(suma,llistaDadesUltimDia,volum){return(
suma(llistaDadesUltimDia.map(volum))
)}

function _27(md){return(
md`## Mapeig de Volums`
)}

function _mapaVolums(){return(
function mapaVolums(embassament) {
  return {
    name: embassament.Estacio,
    value: embassament.Volum_Embassat
  };
}
)}

function _29(md){return(
md`## Funcions i Constants per la Capacitat Total i la Capacitat Restant`
)}

function _dataPieTotal(totalVolumEmbassat,capacitatTotal){return(
[
  { name: "Volum Embassat", value: totalVolumEmbassat },
  {
    name: "Capacitat restant",
    value: capacitatTotal - totalVolumEmbassat
  }
]
)}

function _dataPieLlistaEmbassaments(llistaDadesUltimDia,mapaVolums){return(
llistaDadesUltimDia.map(mapaVolums)
)}

function _dataPieLresto(capacitatTotal,totalVolumEmbassat){return(
[
  {
    name: "Capacitat restant",
    value: capacitatTotal - totalVolumEmbassat
  }
]
)}

function _33(md){return(
md`### Estat actual del volum embassat (hm3) de les Conques Internes de Catalunya
La capacitat total dels embassaments a les conques internes de Catalunya puja al voltant dels 700 hectòmetres cúbics`
)}

function _EstatCapacitatTotal(Plot,width,dataPieTotal){return(
Plot.plot({
  color: {
    scheme: "Blues",
    legend: true
  },

  width,
  height: 200,

  x: {
    label: "Volum Embassat (hm3)"
  },

  marks: [
    Plot.barX(
      dataPieTotal,
      Plot.stackX({
        x: "value",
        fill: "name",
        fillOpacity: 0.8,
        inset: 0.5,
        channels: {},
        tip: true
      })
    )
  ]
})
)}

function _35(md){return(
md`### Desglossament de l'estat actual del volum embassat (hm3) per embassament`
)}

function _EstatCapacitatTotalEmbassament(Plot,width,dataPieLlistaEmbassaments){return(
Plot.plot({
  color: {
    scheme: "Rainbow",
    legend: true
  },

  width,
  height: 200,

  x: {
    label: "Volum Embassat (hm3)"
  },

  marks: [
    Plot.barX(
      dataPieLlistaEmbassaments,
      Plot.stackX({
        x: "value",
        fill: "name",
        fillOpacity: 0.8,
        inset: 0.5,
        channels: {},
        tip: true
      })
    )
  ]
})
)}

function _37(md){return(
md`### Quantitat d'aigua als embassaments
Consulta les barres per saber els percentatges de cada pantà a les Conques Internes de Catalunya`
)}

function _dataColor(){return(
[
  { rang: "(1)25%", domini: 25 },
  { rang: "(2)50%", domini: 25 },
  { rang: "(3)75%", domini: 25 },
  { rang: "(4)100%", domini: 25 }
]
)}

function _llegenda(Plot,dataColor){return(
Plot.plot({
  width: 300,
  height: 40,
  color: {
    //legend: true,
    scheme: "YlGnBu"
  },
  x: {
    domain: [0, 25, 50, 75, 100],
    label: "%"
  },
  marks: [
    Plot.barX(dataColor, {
      x: "domini",
      fill: "rang"
    })
  ]
})
)}

async function _mapCat(d3,FileAttachment,llistaDadesUltimDia,filtraEstacio)
{
  // Creació del contenidor SVG utilitzant d3 i carregant l'arxiu SVG del mapa
  const svgContainer = d3
    .create("div")
    .html(await FileAttachment("mapCatGran@4.svg").text());

  // Selecció de l'element SVG dins del contenidor per a la manipulació posterior
  const svg = svgContainer.select("svg").attr("height", 600); // Set the desired height

  // Llista de noms de les estacions que representen els pantans
  const estacions = [
    "Darnius Boadella (Darnius)",
    "Sau (Vilanova de Sau)",
    "Susqueda (Osor)",
    "la Baells (Cercs)",
    "la Llosa del Cavall (Navès)",
    "Sant Ponç (Clariana de Cardener)",
    "Foix (Castellet i la Gornal)",
    "Siurana (Cornudella de Montsant)",
    "Riudecanyes"
  ];

  // Coordenades de cada pantà en l'SVG (cx, cy)
  const pantans = [
    { cx: 433.3301, cy: 117.6844 }, // Darnius Boadella (Darnius)
    { cx: 374.6579, cy: 192.6312 }, // Sau (Vilanova de Sau)
    { cx: 393.8301, cy: 190.1844 }, // Susqueda (Osor)
    { cx: 292.8301, cy: 160.4344 }, // la Baells (Cercs)
    { cx: 242.491, cy: 168.1545 }, // la Llosa del Cavall (Navès)
    { cx: 244.6173, cy: 191.4743 }, // Sant Ponç (Clariana de Cerdener)
    { cx: 246.7237, cy: 357.8892 }, // Foix (Castellet i la Gornal)
    { cx: 134.8514, cy: 350.4357 }, // Siurana (Cornudella de Montsant)
    { cx: 135.4684, cy: 375.8998 } // Riudecanyes
  ];

  // Capacitats màximes dels embassaments
  const capacitats = [
    61.1, // Darnius Boadella (Darnius)
    165.26, // Sau (Vilanova de Sau)
    233.0, // Susqueda (Osor)
    109.43, // la Baells (Cercs)
    80.0, // la Llosa del Cavall (Navès)
    24.38, // Sant Ponç (Clariana de Cerdener)
    3.74, // Foix (Castellet i la Gornal)
    12.22, // Siurana (Cornudella de Montsant)
    5.32 // Riudecanyes
  ];

  // Escala lineal per determinar el radi dels cercles en funció de la capacitat
  const escalaRadi = d3
    .scaleLinear()
    .domain([d3.min(capacitats), d3.max(capacitats)]) // Domini basat en les capacitats mínimes i màximes
    .range([8, 25]); // Rang de radis de 5px a 20px

  // Escala de color per als cercles en funció del percentatge d'ompliment
  const color = d3
    .scaleThreshold()
    .domain([25, 50, 75, 100]) // Dominis per determinar les categories de color
    .range(["#FFFFCC", "#A1DAB4", "#41B6C4", "#225EA8"]); // Colors per a cada rang

  // Funció per dibuixar els cercles representatius dels pantans
  function dibuixarCercle(pantano, index) {
    //
    //
    var nomEstacio = estacions[index];
    var estacio = llistaDadesUltimDia.filter(filtraEstacio(nomEstacio));
    var percent;
    var colorP;
    if (estacio.length > 0) {
      percent = estacio[0].Percentatge;
      colorP = color(percent);
    } else {
      percent = "ND ";
      colorP = "white";
    }

    const radio = escalaRadi(capacitats[index]); // Calcular el radi basat en la capacitat
    svg
      .append("circle")
      .attr("index", index)
      .attr("classe", "pantanos")
      .attr("estacio", estacions[index])
      .attr("capacitat", capacitats[index])
      .attr("percentatge", percent)
      .attr("cx", pantano.cx) // Coordenada x
      .attr("cy", pantano.cy) // Coordenada y
      .attr("r", radio) // Radi del cercle
      .attr("stroke", "#415a77") // Color del contorn
      .attr("fill", colorP) // Color de l'ompliment basat en el percentatge
      .attr("opacity", 0.9); // Opacitat del cercle
  }

  // Dibuix dels cercles per a cada pantà
  pantans.forEach(dibuixarCercle);

  // Posicions per a l'escala de referència dels radis
  let cxe = 330; // Coordenada x de l'escala
  let cye = 490; // Coordenada y de l'escala
  let cxt = 360; // Coordenada x del text de l'escala
  const radisEscala = [20, 100, 250]; // Valors de capacitat per a l'escala

  // Funció per dibuixar l'escala de referència de radis
  function dibuixarEscalaCercle(r) {
    const radio = escalaRadi(r); // Calcular el radi basat en la capacitat
    svg
      .append("circle")
      .attr("classe", "no")
      .attr("cx", cxe)
      .attr("cy", cye - radio)
      .attr("r", radio)
      .attr("fill", "none")
      .attr("stroke", "#415a77"); // Contorn negre
    svg
      .append("text")
      .text(() => r + " hm3") // Text que indica la capacitat en hm3
      .attr("classe", "no")
      .attr("y", cye - 2 * radio + 10)
      .attr("x", cxt)
      .attr("font-size", 11)
      .attr("font-family", "monospace")
      .attr("fill", "#415a77");
  }

  // Dibuixar l'escala de referència per als radis
  radisEscala.forEach(dibuixarEscalaCercle);

  // Texts ocults inicialment, utilitzats per mostrar informació en passar el ratolí per sobre dels cercles
  svg
    .append("text")
    .attr("id", "textLinea1")
    .attr("classe", "pantanos")
    .text(" linea 1")
    .attr("y", 420)
    .attr("x", 150)
    .attr("font-size", 12)
    .attr("font-family", "monospace")
    .attr("fill", "#415a77");

  svg
    .append("text")
    .attr("id", "textLinea2")
    .attr("classe", "pantanos")
    .text("linea 2")
    .attr("y", 440)
    .attr("x", 150)
    .attr("font-size", 12)
    .attr("font-family", "monospace")
    .attr("fill", "#415a77");

  svg
    .append("text")
    .attr("id", "textLinea3")
    .attr("classe", "pantanos")
    .text("")
    .attr("y", 460)
    .attr("x", 150)
    .attr("font-size", 12)
    .attr("font-family", "monospace")
    .attr("fill", "#415a77");

  // Selecció de tots els cercles amb la classe "pantanos"
  let cercles = svg.selectAll("circle").filter(function (d, i, nodes) {
    return d3.select(this).attr("classe") == "pantanos";
  });

  // Selecció de tots els texts amb la classe "pantanos"
  let textos = svg.selectAll("text").filter(function (d, i, nodes) {
    return d3.select(this).attr("classe") == "pantanos";
  });

  // Ocultar els texts inicialment
  textos.style("visibility", "hidden");

  // Variables per als texts informatius
  let text1 = svg.select("#textLinea1"); // Text per al nom de l'estació
  let text2 = svg.select("#textLinea2"); // Text per a la capacitat
  let text3 = svg.select("#textLinea3"); // Text per al percentatge

  // Events per a quan el ratolí passa per sobre dels cercles
  cercles.on("mouseover", function (event) {
    cercles.style("opacity", 0.2); // Reduir opacitat de tots els cercles
    let cercleOver = d3.select(this); // Seleccionar el cercle actual
    cercleOver.style("opacity", 1); // Restaurar l'opacitat del cercle seleccionat
    textos.style("visibility", "visible"); // Mostrar els texts
    actualitzaTextos(cercleOver); // Actualitzar el contingut dels texts
  });

  cercles.on("mouseout", function () {
    cercles.style("opacity", 0.9); // Restaurar opacitat de tots els cercles
    textos.style("visibility", "hidden"); // Ocultar els texts
  });

  svg.selectAll("#background").on("click", function () {
    cercles.style("opacity", 0.9); // Restaurar opacitat de tots els cercles
  });

  // Funció per actualitzar els texts informatius
  function actualitzaTextos(cercle) {
    text1.text(() => "Estació: " + cercle.attr("estacio"));
    text2.text(() => "Capacitat: " + cercle.attr("capacitat") + " hm3");
    text3.text(() => "Percentatge: " + cercle.attr("percentatge") + "%");
  }

  return svgContainer.node(); // Retornar el contenidor SVG completat
}


export default function define(runtime, observer) {
  const main = runtime.module();
  const fileAttachments = new Map([
    ["mapaPunts.svg", {url: "https://static.observableusercontent.com/files/e48a10d10d2f50c7a00d032ae93753d4c7361677e23831282a7fbcfe7d000dc79564458339945d73634fb11ee145c786d39fa67207626cc1b72bab0bfbacb7da", mimeType: "image/svg+xml"}],
    ["mapaCatGran2@2.svg", {url: "https://static.observableusercontent.com/files/97f70a6adfeaecefd36d2e1a4a9a0586f38cc37d33048e3c7ad4898ee29ef540a5e5204d0f7019c82f9d59417a445b328e536222fdd2e0d64b18844d82d9891d", mimeType: "image/svg+xml"}],
    ["mapCatGran@4.svg", {url: "https://static.observableusercontent.com/files/ecbdb0bfc96be1e1de4837e85f13ab5bb1df38c56f2cc8aebcc848f9dda117c462606024833bf84f7afdb5ae1de9d6c078983636d00a7eb17589c0da7bf1fbe0", mimeType: "image/svg+xml"}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer("dadesTotals")).define("dadesTotals", _dadesTotals);
  main.variable(observer("dadesTotalsGrafica")).define("dadesTotalsGrafica", ["dadesTotals","mapaDades"], _dadesTotalsGrafica);
  main.variable(observer("llistaEstacions")).define("llistaEstacions", ["llistaCompletaEstacions"], _llistaEstacions);
  main.variable(observer("llistaEstacionsL")).define("llistaEstacionsL", ["llistaCompletaEstacionsL"], _llistaEstacionsL);
  main.variable(observer("ultimDia")).define("ultimDia", ["dadesTotalsGrafica"], _ultimDia);
  main.variable(observer("primerDia")).define("primerDia", ["dadesTotalsGrafica"], _primerDia);
  main.variable(observer()).define(["md"], _9);
  main.variable(observer("mapaDades")).define("mapaDades", _mapaDades);
  main.variable(observer("llistaCompletaEstacions")).define("llistaCompletaEstacions", ["dadesTotalsGrafica"], _llistaCompletaEstacions);
  main.variable(observer("llistaCompletaEstacionsL")).define("llistaCompletaEstacionsL", ["dadesTotalsGrafica"], _llistaCompletaEstacionsL);
  main.variable(observer("igualDia")).define("igualDia", _igualDia);
  main.variable(observer("llistaDadesUltimDia")).define("llistaDadesUltimDia", ["dadesTotalsGrafica","igualDia"], _llistaDadesUltimDia);
  main.variable(observer("difDataHores")).define("difDataHores", _difDataHores);
  main.variable(observer("diferenciaHores")).define("diferenciaHores", ["difDataHores","ultimDia"], _diferenciaHores);
  main.variable(observer("filtraEstacio")).define("filtraEstacio", _filtraEstacio);
  main.variable(observer("suma")).define("suma", _suma);
  main.variable(observer("volum")).define("volum", _volum);
  main.variable(observer("percentatge")).define("percentatge", _percentatge);
  main.variable(observer("volumTotal")).define("volumTotal", _volumTotal);
  main.variable(observer("average")).define("average", _average);
  main.variable(observer()).define(["md"], _23);
  main.variable(observer("totalVolum")).define("totalVolum", ["suma","llistaDadesUltimDia","volum"], _totalVolum);
  main.variable(observer("capacitatTotal")).define("capacitatTotal", ["suma","llistaDadesUltimDia","volumTotal"], _capacitatTotal);
  main.variable(observer("totalVolumEmbassat")).define("totalVolumEmbassat", ["suma","llistaDadesUltimDia","volum"], _totalVolumEmbassat);
  main.variable(observer()).define(["md"], _27);
  main.variable(observer("mapaVolums")).define("mapaVolums", _mapaVolums);
  main.variable(observer()).define(["md"], _29);
  main.variable(observer("dataPieTotal")).define("dataPieTotal", ["totalVolumEmbassat","capacitatTotal"], _dataPieTotal);
  main.variable(observer("dataPieLlistaEmbassaments")).define("dataPieLlistaEmbassaments", ["llistaDadesUltimDia","mapaVolums"], _dataPieLlistaEmbassaments);
  main.variable(observer("dataPieLresto")).define("dataPieLresto", ["capacitatTotal","totalVolumEmbassat"], _dataPieLresto);
  main.variable(observer()).define(["md"], _33);
  main.variable(observer("EstatCapacitatTotal")).define("EstatCapacitatTotal", ["Plot","width","dataPieTotal"], _EstatCapacitatTotal);
  main.variable(observer()).define(["md"], _35);
  main.variable(observer("EstatCapacitatTotalEmbassament")).define("EstatCapacitatTotalEmbassament", ["Plot","width","dataPieLlistaEmbassaments"], _EstatCapacitatTotalEmbassament);
  main.variable(observer()).define(["md"], _37);
  main.variable(observer("dataColor")).define("dataColor", _dataColor);
  main.variable(observer("llegenda")).define("llegenda", ["Plot","dataColor"], _llegenda);
  main.variable(observer("viewof mapCat")).define("viewof mapCat", ["d3","FileAttachment","llistaDadesUltimDia","filtraEstacio"], _mapCat);
  main.variable(observer("mapCat")).define("mapCat", ["Generators", "viewof mapCat"], (G, _) => G.input(_));
  return main;
}
