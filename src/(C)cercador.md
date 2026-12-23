---
theme: [light, alt]
title: Cercador
toc: false
---

<div class="hero">
<h1>Estat i Evolució dels Embassaments</h1>
  <h2>Utilitzeu el cercador temporal per comparar l’estat i l’evolució dels embassaments de les conques internes de Catalunya des de l'any 2000 fins a l’actualitat, i així comprendre millor les tendències estacionals i les fluctuacions
  </h2>
</div>

<div class="card">
<iframe width="100%" height="1791" frameborder="0"
  src="https://observablehq.com/embed/59804157217a115d@820?cells=viewof+dataInici%2Cviewof+dataFinal%2CgrafPeriode%2Cviewof+selectEstacio%2CgrafMitja%2CHeatMap&api_key=845f915e77f4063e584c383040daa72f69c0387d"></iframe>
</div>

<style>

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