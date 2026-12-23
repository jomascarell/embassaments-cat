---
theme: [light, alt]
title: Tendències Estacionals
toc: false
---

<div class="hero">
<h1>Tendències Estacionals dels Embassaments</h1>
  <h2>Anàlisi mensual dels percentatges d'aigua emmagatzemada per detectar tendències estacionals al llarg dels anys de dades disponibles</h2>
</div>

<div class="card">
<iframe width="100%" height="614" frameborder="0"
  src="https://observablehq.com/embed/860667c95630c57b@356?cells=TendenciesEstacionals&api_key=5b4375128774be6e538b9cca5117dcc8015ded51"></iframe>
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