// https://observablehq.com/@jmj11/estat-actual@414
function _1(md){return(
md`# Estat Actual`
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
    Estacio: dato.estaci.replace(/^.*?Embassament de /, ""),
     EstacioL: dato.estaci.replace(/^.*?(?=Embassament)/, ""),
    Nivell_Absolut: parseFloat(dato.nivell_absolut),
    Percentatge: parseFloat(dato.percentatge_volum_embassat),
    Volum_Embassat: parseFloat(dato.volum_embassat),
    Volum_Total:
      (parseFloat(dato.volum_embassat) / parseFloat(dato.percentatge_volum_embassat)) * 100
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
    estacio: embassament.Estacio,
    volum: embassament.Volum_Embassat,
    percentatge: embassament.Volum_Total
  };
}
)}

function _29(md){return(
md`## Funcions i Constants per la Capacitat Total i la Capacitat Restant`
)}

function _dataPieTotal(totalVolumEmbassat,capacitatTotal){return(
[
  { estacio: "Volum Embassat", volum: totalVolumEmbassat },
  {
    estacio: "Capacitat Restant",
    volum: capacitatTotal - totalVolumEmbassat
  }
]
)}

function _dataPieLlistaEmbassaments(llistaDadesUltimDia,mapaVolums){return(
llistaDadesUltimDia.map(mapaVolums)
)}

function _dataPieLresto(capacitatTotal,totalVolumEmbassat){return(
[
  {
    estacio: "Capacitat Restant",
    volum: capacitatTotal - totalVolumEmbassat
  }
]
)}

function _33(md){return(
md`# ÚLTIMA ENTRADA DE DADES:`
)}

function _34(md){return(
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
        x: "volum",
        fill: "estacio",
        fillOpacity: 0.8,
        inset: 0.5,
        channels: {},
        tip: {
          format: {
            Estacio: true
          }
        }
      })
    )
  ]
})
)}

function _36(md){return(
md`### Desglossament de l'estat actual del volum embassat (hm3) per embassament`
)}

function _CapacitatPerEmbassament(Plot,width,dataPieLlistaEmbassaments){return(
Plot.plot({
  color: {
    scheme: "Rainbow",
    legend: false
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
        x: "volum",
        fill: "estacio",
        fillOpacity: 0.8,
        inset: 0.5,
        channels: {},
        tip: true
      })
    )
  ]
})
)}

function _38(md){return(
md`## Quantitat d'aigua als embassaments
Consulta les barres per conèixer els percentatges de cada pantà a les Conques Internes de Catalunya respecte a la seva capacitat total`
)}

function _GraficColumnes(Plot,width,llistaDadesUltimDia){return(
Plot.plot({
  width,
  marginBottom: 100,
  marginLeft: 70,
  x: {
    padding: 0.2,
    tickRotate: -25,
    label: "Estació"
  },
  y: {
    grid: true,
    label: "Volum Total Embassat (Hm3)"
  },
  marks: [
    Plot.barY(llistaDadesUltimDia, {
      x: "Estacio",
      y: "Volum_Total",
      fill: "#B1D5E7",
      fillOpacity: 0.7,
      channels: {},
      tip: true
    }),
    Plot.barY(llistaDadesUltimDia, {
      x: "Estacio",
      y: "Volum_Embassat",
      fill: "#5A9BCA",
      fillOpacity: 0.9
    }),
    Plot.tickY(llistaDadesUltimDia, {
      x: "Estacio",
      y: "Volum_Embassat",
      stroke: "white"
    }),
    Plot.text(llistaDadesUltimDia, {
      x: "Estacio",
      y: "Volum_Embassat",
      dy: "-6",
      text: (d, i) => llistaDadesUltimDia[i].Percentatge + "%",
      fontSize: 12,
      fontWeight: 600
    })
  ]
})
)}

function _entradaDades(Plot,ultimDia,dadesTotals){return(
Plot.plot({
  title: "Actualització diària dels embassaments",
  subtitle:
    "Última Actualització: " +
    ultimDia.toLocaleDateString() +
    " & Dades Carregades: " +
    dadesTotals.length +
    " registres"
})
)}

function _search(Inputs,dadesTotalsGrafica){return(
Inputs.search(dadesTotalsGrafica)
)}

function _taulaDades(Inputs,search){return(
Inputs.table(search, {
  format: {
    Dia: (x) => x.toLocaleDateString()
  },
  columns: ["Dia", "Estacio", "Percentatge", "Volum_Embassat"],
  header: {
    Dia: "Data",
    Estacio: "Embassament ",
    Percentatge: "Volum Embassat (%)",
    Volum_Embassat: "Volum embassat (hm3)"
  }
})
)}

export default function define(runtime, observer) {
  const main = runtime.module();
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
  main.variable(observer()).define(["md"], _34);
  main.variable(observer("EstatCapacitatTotal")).define("EstatCapacitatTotal", ["Plot","width","dataPieTotal"], _EstatCapacitatTotal);
  main.variable(observer()).define(["md"], _36);
  main.variable(observer("CapacitatPerEmbassament")).define("CapacitatPerEmbassament", ["Plot","width","dataPieLlistaEmbassaments"], _CapacitatPerEmbassament);
  main.variable(observer()).define(["md"], _38);
  main.variable(observer("GraficColumnes")).define("GraficColumnes", ["Plot","width","llistaDadesUltimDia"], _GraficColumnes);
  main.variable(observer("entradaDades")).define("entradaDades", ["Plot","ultimDia","dadesTotals"], _entradaDades);
  main.variable(observer("viewof search")).define("viewof search", ["Inputs","dadesTotalsGrafica"], _search);
  main.variable(observer("search")).define("search", ["Generators", "viewof search"], (G, _) => G.input(_));
  main.variable(observer("taulaDades")).define("taulaDades", ["Inputs","search"], _taulaDades);
  return main;
}
