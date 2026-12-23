---
theme: [light, dashboard]
title: Estat Actual
toc: false
---

<div class="hero">
<h1>Estat actual dels Embassaments de les Conques Internes de Catalunya</h1>
</div>

<div class="grid grid-cols-2">
  <div class="card grid-rowspan-2">
    <h2 style="color: #495057; font-size: 16px; font-weight: 600">Estat dels embassaments: mapa</h2>
    <h3 style="color: #6c757d; font-size: 14px;">Selecciona cada pantà per veure'n la capacitat i l'estat actual</h3>
    <iframe width="100%" height="775" frameborder="0"
  src="https://observablehq.com/embed/496afaedfb637614@303?cells=llegenda%2Cviewof+mapCat&api_key=e181f126783a48d85d28d122f1f37d700c112363"></iframe>
  </div>

  <div class="card">
    <h2 style="color: #495057; font-size: 16px; font-weight: 600">Estat actual del volum embassat (hm3) de les Conques Internes de Catalunya</h2>
    <h3 style="color: #6c757d; font-size: 14px;">La capacitat total dels embassaments a les conques internes de Catalunya puja al voltant dels 700 hectòmetres cúbics</h3>
   <iframe width="100%" height="314" frameborder="0"
  src="https://observablehq.com/embed/6e0b061a839e60c6@414?cells=EstatCapacitatTotal&api_key=2b8918ad0cf2a84781865ea8b92e77409982f262"></iframe>
  </div>

  <div class="card">
    <h2 style="color: #495057; font-size: 16px; font-weight: 600">Desglossament de l'estat actual del volum embassat (hm3) per embassament</h2>
    <h3 style="color: #6c757d; font-size: 14px;">Distribució del volum d'aigua embassada en hectòmetres cúbics per embassament, mostrant la capacitat actual amb relació amb el total del volum embassat</h3>
    <iframe width="100%" height="276" frameborder="0"
  src="https://observablehq.com/embed/6e0b061a839e60c6@414?cells=CapacitatPerEmbassament&api_key=2b8918ad0cf2a84781865ea8b92e77409982f262"></iframe>
  </div>
</div>

<div class="grid grid-cols-1" style="grid-auto-rows: 650px;">
  <div class="card">
    <h2 style="color: #495057; font-size: 16px; font-weight: 600">Quantitat d'aigua als embassaments</h2>
    <h3 style="color: #6c757d; font-size: 14px;">Consulta les barres per conèixer els percentatges de cada pantà a les Conques Internes de Catalunya respecte a la seva capacitat total</h3>
    <iframe width="100%" height="546" frameborder="0"
  src="https://observablehq.com/embed/6e0b061a839e60c6@414?cells=GraficColumnes&api_key=2b8918ad0cf2a84781865ea8b92e77409982f262"></iframe>
  </div>
</div>

<div class="grid grid-cols-1" style="grid-auto-rows: 520px;">
  <div class="card">
    <h2 style="color: #495057; font-size: 16px; font-weight: 600"></h2>
    <h3 style="color: #6c757d; font-size: 14px;"></h3>
    <iframe width="100%" height="477" frameborder="0"
  src="https://observablehq.com/embed/6e0b061a839e60c6@414?cells=entradaDades%2CtaulaDades&api_key=2b8918ad0cf2a84781865ea8b92e77409982f262"></iframe>
  </div>
</div>


<style>

.container {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding-top: 56.25%; /* 16:9 Aspect Ratio (divide 9 by 16 = 0.5625) */
}

/* Then style the iframe to fit in the container div with full height and width */
.responsive-iframe {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100%;
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: var(--sans-serif);
  margin: 1rem 0 0rem;
  text-wrap: balance;
  text-align: center;
}

.hero h1 {
  margin: 0.3rem 0;
  padding: 0.3rem 0;
  max-width: none;
  font-size: 14vw;
  font-weight: 900;
  line-height: 1.2;
  background: linear-gradient(40deg, #62C2BF, #2592BE, #23479C, #081D58);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero h2 {
  margin: 0;
  max-width: none;
  font-size: 26px;
  font-style: initial;
  font-weight: 500;
  line-height: 1.3;
  color: var(--theme-foreground-muted);
}

@media (min-width: 640px) {
  .hero h1 {
    font-size: 35px;
  }
}

</style>