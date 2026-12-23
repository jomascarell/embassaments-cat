---
theme: [light, alt]
title: Monitor
toc: false
---

<div class="hero">
<h1>Percentatge del Volum Embassat en les Últimes 48 hores</h1>
  <h2>Monitor interactiu del volum d’aigua embassada, amb ajustos de temps per a un seguiment detallat en intervals de 24 a 96 hores</h2>
</div>

<div class="card">
<iframe width="100%" height="587" frameborder="0"
  src="https://observablehq.com/embed/26c6c70766fdf870@343?cells=Monitor%2Cviewof+tempsEnhores&api_key=749b3772f6b795038d3213e77acc64e21659f3e0"></iframe>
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