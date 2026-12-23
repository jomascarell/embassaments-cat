// https://observablehq.com/@jmj11/monitor@343
function _1(md){return(
md`# Monitor`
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

function _dadesDifHores(dadesTotalsGrafica,diferenciaHores,tempsEnhores){return(
dadesTotalsGrafica.filter(diferenciaHores(tempsEnhores))
)}

function _ultimDia(dadesTotalsGrafica){return(
dadesTotalsGrafica[0].Dia
)}

function _primerDia(dadesTotalsGrafica){return(
dadesTotalsGrafica[dadesTotalsGrafica.length - 1].Dia
)}

function _10(md){return(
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

function _24(md){return(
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

function _28(md){return(
md`## Mapeig de Volums`
)}

function _29(md){return(
md`## GRÀFICA DANA`
)}

function _mapaVolums(){return(
function mapaVolums(embassament) {
  return {
    name: embassament.Estacio,
    value: embassament.Volum_Embassat
  };
}
)}

function _Monitor(Plot,width,dadesDifHores){return(
Plot.plot({
  width,
  marginTop: 40,
  marginBottom: 40,
  marginLeft: 50,

  color: { scheme: "Rainbow", legend: true },
  y: { domain: [0, 100] },
  inset: 10,
  marks: [
    Plot.frame({ fill: "#eaeaea" }),
    Plot.gridY({ stroke: "white", strokeOpacity: 0.3 }),
    Plot.gridX({ stroke: "white", strokeOpacity: 1 }),
    Plot.line(dadesDifHores, {
      x: "Dia",
      y: "Percentatge",
      stroke: "Estacio",
      strokeWidth: 2,
      tip: {
        format: {
          Estacio: true,
          Percentatge: true,
          x: (d) => d.toLocaleDateString()
        }
      }
    }),
    Plot.ruleX([dadesDifHores[dadesDifHores.length - 1].Dia])
  ]
})
)}

function _tempsEnhores(Inputs){return(
Inputs.range([96, 24], {
  value: 48,
  label: "Hores Prèvies",
  step: 12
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
  main.variable(observer("dadesDifHores")).define("dadesDifHores", ["dadesTotalsGrafica","diferenciaHores","tempsEnhores"], _dadesDifHores);
  main.variable(observer("ultimDia")).define("ultimDia", ["dadesTotalsGrafica"], _ultimDia);
  main.variable(observer("primerDia")).define("primerDia", ["dadesTotalsGrafica"], _primerDia);
  main.variable(observer()).define(["md"], _10);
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
  main.variable(observer()).define(["md"], _24);
  main.variable(observer("totalVolum")).define("totalVolum", ["suma","llistaDadesUltimDia","volum"], _totalVolum);
  main.variable(observer("capacitatTotal")).define("capacitatTotal", ["suma","llistaDadesUltimDia","volumTotal"], _capacitatTotal);
  main.variable(observer("totalVolumEmbassat")).define("totalVolumEmbassat", ["suma","llistaDadesUltimDia","volum"], _totalVolumEmbassat);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer()).define(["md"], _29);
  main.variable(observer("mapaVolums")).define("mapaVolums", _mapaVolums);
  main.variable(observer("Monitor")).define("Monitor", ["Plot","width","dadesDifHores"], _Monitor);
  main.variable(observer("viewof tempsEnhores")).define("viewof tempsEnhores", ["Inputs"], _tempsEnhores);
  main.variable(observer("tempsEnhores")).define("tempsEnhores", ["Generators", "viewof tempsEnhores"], (G, _) => G.input(_));
  return main;
}
