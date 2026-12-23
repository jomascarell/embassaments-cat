// https://observablehq.com/@jmj11/tendencies-estacionals@356
function _1(md){return(
md`# Tendències Estacionals`
)}

function _2(md){return(
md`## Variables i Constants globals`
)}

function _dadesTotals(){return(
fetch(
  "https://analisi.transparenciacatalunya.cat/resource/gn9e-3qhr.json?$order=dia DESC&$limit=200000"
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

function _10(md){return(
md`## Funcions per Manipular i Processar Dades`
)}

function _mapaDades(){return(
function mapaDades(dato) {
  return {
    Dia: new Date(dato.dia),
    Reservoir: dato.estaci.replace(/^.*?Embassament de /, ""),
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
    if (llistaEmbassaments.indexOf(embassament.Reservoir) == -1) {
      llistaEmbassaments.push(embassament.Reservoir);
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

function _mapaVolums(){return(
function mapaVolums(embassament) {
  return {
    name: embassament.Estacio,
    value: embassament.Volum_Embassat
  };
}
)}

function _30(md){return(
md`## GRÀFICA QUE MOSTRA EL VOLUM EMBASSAT PER ESTACIÓ`
)}

function _dataInici(Inputs,primerDia,ultimDia){return(
Inputs.date({
  label: "Data Inici",
  value: primerDia,
  range: [primerDia, ultimDia]
})
)}

function _dataFinal(Inputs,ultimDia){return(
Inputs.date({ label: "Data Final", value: ultimDia })
)}

function _33(md){return(
md`## NOVES VISUALITZACIONS`
)}

function _TendenciesEstacionals(Plot,dadesTotals,width,dadesTotalsGrafica){return(
Plot.plot({
  title: "Loaded data: " + dadesTotals.length.toLocaleString("en-US") + " records",
  height: 460,
  width,
  marginLeft: 180,
  padding: 0,
  y: { label: null },
  x: {
    label: "Month",
    tickFormat: Plot.formatMonth("en", "short")
  },
  color: {
    scheme: "YlGnBu",
    legend: true,
    zero: true,
    domain: [0, 100],
    label: "Reserve level (%)",
    tickFormat: (d) => d + "%"
  },
  marks: [
    Plot.cell(
      dadesTotalsGrafica,
      Plot.group(
        { fill: "mean" },
        {
          x: (d) => d.Dia.getUTCMonth(),
          y: "Reservoir",
          fill: "Percentatge",
          inset: 0.5,
          tip: {
            format: {
              y: true,
              fill: (d) => d.toFixed(1) + "%",
              x: Plot.formatMonth("en", "short")
            }
          }
        }
      )
    )
  ]
})
)}

function _35(dadesTotals){return(
dadesTotals.length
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
  main.variable(observer("mapaVolums")).define("mapaVolums", _mapaVolums);
  main.variable(observer()).define(["md"], _30);
  main.variable(observer("viewof dataInici")).define("viewof dataInici", ["Inputs","primerDia","ultimDia"], _dataInici);
  main.variable(observer("dataInici")).define("dataInici", ["Generators", "viewof dataInici"], (G, _) => G.input(_));
  main.variable(observer("viewof dataFinal")).define("viewof dataFinal", ["Inputs","ultimDia"], _dataFinal);
  main.variable(observer("dataFinal")).define("dataFinal", ["Generators", "viewof dataFinal"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _33);
  main.variable(observer("TendenciesEstacionals")).define("TendenciesEstacionals", ["Plot","dadesTotals","width","dadesTotalsGrafica"], _TendenciesEstacionals);
  main.variable(observer()).define(["dadesTotals"], _35);
  return main;
}
