// https://observablehq.com/@jmj11/cercador@820
function _1(md){return(
md`# Cercador`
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
      (parseFloat(dato.volum_embassat) /
        parseFloat(dato.percentatge_volum_embassat)) *
      100
  };
}
)}

function _dadesTotalsEstacio(dadesTotalsGrafica){return(
function dadesTotalsEstacio(nom) {
  return dadesTotalsGrafica.filter(function (embassament) {
    return embassament.Estacio === nom;
  });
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

function _difDataDies(){return(
function difDataDies(data1, data2) {
  return (data1.valueOf() - data2.valueOf()) / (1000 * 60 * 60 * 24);
}
)}

function _menorIgualDia(difDataDies){return(
function menorIgualDia(data1, data2) {
  return difDataDies(data1, data2) <= 0;
}
)}

function _entreDosDates(menorIgualDia){return(
function entreDosDates(diaInici, diaFinal) {
  return function (embassament) {
    return (
      menorIgualDia(diaInici, embassament.Dia) &&
      menorIgualDia(embassament.Dia, diaFinal)
    );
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

function _27(md){return(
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

function _31(md){return(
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

function _dataInici(Inputs,ultimDia,primerDia){return(
Inputs.date({
  label: "Data d'Inci",
  value: new Date(ultimDia.getFullYear().toString()),
  range: [primerDia, ultimDia]
})
)}

function _dataFinal(Inputs,ultimDia){return(
Inputs.date({
  label: "Data Final",
  value: new Date(ultimDia.getTime() + 12 * 60 * 60 * 1000)
})
)}

function _grafPeriode(Plot,dataInici,dataFinal,width,dadesTotalsGrafica){return(
Plot.plot({
  subtitle:
    "Data Inici: " +
    dataInici.toLocaleDateString() +
    "    Data Final: " +
    dataFinal.toLocaleDateString(),

  color: { scheme: "Rainbow", legend: true },
  width,
  x: {
    domain: [dataInici, dataFinal],
    clamp: true
  },

  y: { domain: [0, 100] },

  marks: [
    Plot.lineY(dadesTotalsGrafica, {
      x: "Dia",
      y: "Percentatge",
      stroke: "Estacio",
      strokeWidth: 1,
      channels: {},
      tip: {
        format: {
          Estacio: true,
          Percentatge: true,
          x: (d) => d.toLocaleDateString()
        }
      }
    }),
    Plot.ruleY([0]),
    Plot.ruleX([dataInici]),
    Plot.ruleX([dataFinal])
  ]
})
)}

function _domini(dataInici,dataFinal){return(
[dataInici, dataFinal]
)}

function _mitjanaPercentatgeEntreDates(average,llistaEstacionsEntreDates,percentatge){return(
average(
  llistaEstacionsEntreDates.map(percentatge)
)
)}

function _mitjanaPercentatge(average,dadesSelect,percentatge){return(
average(dadesSelect.map(percentatge))
)}

function _dadesSelect(dadesTotalsEstacio,selectEstacio){return(
dadesTotalsEstacio(selectEstacio)
)}

function _llistaEstacionsEntreDates(dadesSelect,entreDosDates,dataInici,dataFinal){return(
dadesSelect.filter(
  entreDosDates(dataInici, dataFinal)
)
)}

function _selectEstacio(Inputs,llistaEstacions){return(
Inputs.select(llistaEstacions, {
  label: "Selecciona l'Embassament:"
})
)}

function _grafMitja(Plot,selectEstacio,width,domini,mitjanaPercentatgeEntreDates,dadesSelect){return(
Plot.plot({
  title: selectEstacio,
  width,

  grid: true,
  x: {
    domain: domini,
    clamp: true
  },
  y: {
    label: "Mitjana Percentual"
  },
  marks: [
    Plot.ruleY([0]),
    Plot.ruleY([mitjanaPercentatgeEntreDates], {
      stroke: "red",
      strokeWidth: 1,
      channels: {
        mitjana: "mitjanaPercentatge"
      },
      tip: true
    }),
    Plot.areaY(dadesSelect, {
      x: "Dia",
      y: "Percentatge",
      fillOpacity: 0.5,
      fill: "#dee2e6"
    }),
    Plot.lineY(dadesSelect, {
      x: "Dia",
      y: "Percentatge",
      stroke: "Estacio",
      channels: {
        //Dia: "Dia",
        //Estacio: "Estacio"
      },
      tip: {
        format: {
          Estacio: true,
          Percentatge: true,
          x: (d) => d.toLocaleDateString()
        }
      }
    })
  ]
})
)}

function _43(d3,grafMitja,dataInici,dataFinal,$0,$1,average,dadesSelect,entreDosDates,percentatge)
{
  const zoom = d3.zoom().on("zoom", handleZoom);

  function handleZoom(e) {
    const scale = grafMitja.scale("x");
    const x = d3.scaleLinear().domain(scale.domain).range(scale.range);
    const startDate = new Date(
      Math.max(e.transform.rescaleX(x).domain()[0], dataInici.getTime())
    );
    const endDate = new Date(
      Math.min(e.transform.rescaleX(x).domain()[1], dataFinal.getTime())
    );

    $0.value = [startDate, endDate];

    $1.value = average(
      dadesSelect.filter(entreDosDates(startDate, endDate)).map(percentatge)
    );
  }

  function initZoom() {
    d3.select(grafMitja).call(zoom);
  }

  initZoom();
}


function _HeatMap(Plot,width,dataInici,dataFinal,dadesTotalsGrafica){return(
Plot.plot({
  marginLeft: 160,
  width,
  height: 600,
  marginBottom: 30,
  padding: 0,
  round: false,
  label: null,
  x: {
    domain: [dataInici, dataFinal],
    clamp: true,
    axis: "top"
  },
  color: {
    scheme: "YlGnBu",
    legend: true,
    label: "Volum Embassat (%)",
    domain: [0, 100]
  },
  marks: [
    Plot.barX(dadesTotalsGrafica, {
      x: "Dia",
      y: "Estacio",
      interval: "month",
      inset: 0.5,
      fill: "Percentatge",
      title: "Percentatge"
    })
  ]
})
)}

function _filtraPerAny(){return(
function filtraPerAny(dades, any) {
  return dades.filter((d) => d.Dia.getFullYear() === any);
}
)}

function _tempsEnhores(){return(
48
)}

function _dadesDifHores(dadesTotalsGrafica,diferenciaHores,tempsEnhores){return(
dadesTotalsGrafica.filter(diferenciaHores(tempsEnhores))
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
  main.variable(observer("dadesTotalsEstacio")).define("dadesTotalsEstacio", ["dadesTotalsGrafica"], _dadesTotalsEstacio);
  main.variable(observer("llistaCompletaEstacions")).define("llistaCompletaEstacions", ["dadesTotalsGrafica"], _llistaCompletaEstacions);
  main.variable(observer("llistaCompletaEstacionsL")).define("llistaCompletaEstacionsL", ["dadesTotalsGrafica"], _llistaCompletaEstacionsL);
  main.variable(observer("igualDia")).define("igualDia", _igualDia);
  main.variable(observer("llistaDadesUltimDia")).define("llistaDadesUltimDia", ["dadesTotalsGrafica","igualDia"], _llistaDadesUltimDia);
  main.variable(observer("difDataHores")).define("difDataHores", _difDataHores);
  main.variable(observer("diferenciaHores")).define("diferenciaHores", ["difDataHores","ultimDia"], _diferenciaHores);
  main.variable(observer("difDataDies")).define("difDataDies", _difDataDies);
  main.variable(observer("menorIgualDia")).define("menorIgualDia", ["difDataDies"], _menorIgualDia);
  main.variable(observer("entreDosDates")).define("entreDosDates", ["menorIgualDia"], _entreDosDates);
  main.variable(observer("filtraEstacio")).define("filtraEstacio", _filtraEstacio);
  main.variable(observer("suma")).define("suma", _suma);
  main.variable(observer("volum")).define("volum", _volum);
  main.variable(observer("percentatge")).define("percentatge", _percentatge);
  main.variable(observer("volumTotal")).define("volumTotal", _volumTotal);
  main.variable(observer("average")).define("average", _average);
  main.variable(observer()).define(["md"], _27);
  main.variable(observer("totalVolum")).define("totalVolum", ["suma","llistaDadesUltimDia","volum"], _totalVolum);
  main.variable(observer("capacitatTotal")).define("capacitatTotal", ["suma","llistaDadesUltimDia","volumTotal"], _capacitatTotal);
  main.variable(observer("totalVolumEmbassat")).define("totalVolumEmbassat", ["suma","llistaDadesUltimDia","volum"], _totalVolumEmbassat);
  main.variable(observer()).define(["md"], _31);
  main.variable(observer("mapaVolums")).define("mapaVolums", _mapaVolums);
  main.variable(observer("viewof dataInici")).define("viewof dataInici", ["Inputs","ultimDia","primerDia"], _dataInici);
  main.variable(observer("dataInici")).define("dataInici", ["Generators", "viewof dataInici"], (G, _) => G.input(_));
  main.variable(observer("viewof dataFinal")).define("viewof dataFinal", ["Inputs","ultimDia"], _dataFinal);
  main.variable(observer("dataFinal")).define("dataFinal", ["Generators", "viewof dataFinal"], (G, _) => G.input(_));
  main.variable(observer("grafPeriode")).define("grafPeriode", ["Plot","dataInici","dataFinal","width","dadesTotalsGrafica"], _grafPeriode);
  main.define("initial domini", ["dataInici","dataFinal"], _domini);
  main.variable(observer("mutable domini")).define("mutable domini", ["Mutable", "initial domini"], (M, _) => new M(_));
  main.variable(observer("domini")).define("domini", ["mutable domini"], _ => _.generator);
  main.define("initial mitjanaPercentatgeEntreDates", ["average","llistaEstacionsEntreDates","percentatge"], _mitjanaPercentatgeEntreDates);
  main.variable(observer("mutable mitjanaPercentatgeEntreDates")).define("mutable mitjanaPercentatgeEntreDates", ["Mutable", "initial mitjanaPercentatgeEntreDates"], (M, _) => new M(_));
  main.variable(observer("mitjanaPercentatgeEntreDates")).define("mitjanaPercentatgeEntreDates", ["mutable mitjanaPercentatgeEntreDates"], _ => _.generator);
  main.variable(observer("mitjanaPercentatge")).define("mitjanaPercentatge", ["average","dadesSelect","percentatge"], _mitjanaPercentatge);
  main.variable(observer("dadesSelect")).define("dadesSelect", ["dadesTotalsEstacio","selectEstacio"], _dadesSelect);
  main.variable(observer("llistaEstacionsEntreDates")).define("llistaEstacionsEntreDates", ["dadesSelect","entreDosDates","dataInici","dataFinal"], _llistaEstacionsEntreDates);
  main.variable(observer("viewof selectEstacio")).define("viewof selectEstacio", ["Inputs","llistaEstacions"], _selectEstacio);
  main.variable(observer("selectEstacio")).define("selectEstacio", ["Generators", "viewof selectEstacio"], (G, _) => G.input(_));
  main.variable(observer("grafMitja")).define("grafMitja", ["Plot","selectEstacio","width","domini","mitjanaPercentatgeEntreDates","dadesSelect"], _grafMitja);
  main.variable(observer()).define(["d3","grafMitja","dataInici","dataFinal","mutable domini","mutable mitjanaPercentatgeEntreDates","average","dadesSelect","entreDosDates","percentatge"], _43);
  main.variable(observer("HeatMap")).define("HeatMap", ["Plot","width","dataInici","dataFinal","dadesTotalsGrafica"], _HeatMap);
  main.variable(observer("filtraPerAny")).define("filtraPerAny", _filtraPerAny);
  main.variable(observer("tempsEnhores")).define("tempsEnhores", _tempsEnhores);
  main.variable(observer("dadesDifHores")).define("dadesDifHores", ["dadesTotalsGrafica","diferenciaHores","tempsEnhores"], _dadesDifHores);
  return main;
}
