import { brand, buildingCatalog, cropCatalog, livestockCatalog, resources } from '../data/gameConfig.js';
import {
  buyPlot,
  collectFromPlot,
  getBuildingById,
  getCropById,
  getLivestockById,
  getPlotBonus,
  getSelectedPlot,
  placeBuilding,
  placeLivestock,
  plantCrop,
} from './gameState.js';

const views = [
  ['overview', 'Overview'],
  ['plots', 'Plots'],
  ['buildings', 'Buildings'],
  ['livestock', 'Livestock'],
  ['resources', 'Resources'],
  ['contracts', 'Contracts'],
  ['market', 'Market'],
  ['events', 'Events'],
  ['settings', 'Settings'],
];

const quickActions = ['Shop', 'Build', 'Collect', 'Decor', 'Map', 'Daily Rewards', 'Visitors', 'Orders', 'Leaderboards'];

export const renderApp = (state, dispatch) => {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <main class="game-shell">
      ${renderTopBar(state)}
      <section class="game-layout">
        ${renderLeftNav(state)}
        <section class="farm-stage" aria-label="Farm overview map">
          ${renderHero(state)}
          ${renderFarmGrid(state)}
        </section>
        ${renderRightPanel(state)}
      </section>
      ${renderBottomBar()}
    </main>
  `;

  app.querySelectorAll('[data-view]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'view', view: button.dataset.view }));
  });

  app.querySelectorAll('[data-plot]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'selectPlot', plotId: button.dataset.plot }));
  });

  app.querySelectorAll('[data-buy-plot]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'replaceState', state: buyPlot(state, button.dataset.buyPlot) }));
  });

  app.querySelectorAll('[data-crop]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'replaceState', state: plantCrop(state, button.dataset.crop) }));
  });

  app.querySelectorAll('[data-building]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'replaceState', state: placeBuilding(state, button.dataset.building) }));
  });

  app.querySelectorAll('[data-livestock]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'replaceState', state: placeLivestock(state, button.dataset.livestock) }));
  });

  app.querySelectorAll('[data-collect]').forEach((button) => {
    button.addEventListener('click', () => dispatch({ type: 'replaceState', state: collectFromPlot(state, button.dataset.collect) }));
  });
};

const renderTopBar = (state) => `
  <header class="top-bar">
    <div class="brand-lockup">
      <div class="logo-mark">PA</div>
      <div>
        <h1>${brand.gameName}</h1>
        <p>${brand.tagline}</p>
      </div>
    </div>
    <div class="level-card">
      <strong>Level ${state.player.level}</strong>
      <span><i style="width:${state.player.xp}%"></i></span>
      <small>${state.player.xp}% XP</small>
    </div>
    <div class="resource-strip">
      ${resources
        .map((resource) => `<span><b>${resource.icon}</b> ${state.resources[resource.id]}</span>`)
        .join('')}
    </div>
    <div class="wallet ${state.player.walletConnected ? 'connected' : ''}">Wallet ${state.player.walletConnected ? 'Connected' : 'Offline'}</div>
  </header>
`;

const renderLeftNav = (state) => `
  <nav class="left-nav" aria-label="Main sections">
    ${views
      .map(
        ([id, label]) => `
          <button class="nav-button ${state.activeView === id ? 'active' : ''}" data-view="${id}">
            <span>${label}</span>
          </button>
        `,
      )
      .join('')}
    <div class="brand-note">
      <strong>${brand.sponsor}</strong>
      <span>${brand.creator}</span>
    </div>
  </nav>
`;

const renderHero = (state) => {
  const selectedPlot = getSelectedPlot(state);
  return `
    <div class="hero-card">
      <div>
        <p class="eyebrow">${state.event.name}</p>
        <h2>${brand.eventCallout}</h2>
        <p>Golden rewards are waiting. ${state.event.cta}</p>
      </div>
      <div class="plot-certificate">
        <span>Land NFT — ${state.player.ownedPlotsLabel}</span>
        <strong>${selectedPlot.id}</strong>
        <small>${selectedPlot.type} · ${selectedPlot.status} · +${(getPlotBonus(selectedPlot) * 100).toFixed(1)}% yield</small>
      </div>
    </div>
  `;
};

const renderFarmGrid = (state) => `
  <div class="farm-grid">
    ${state.plots.map((plot) => renderPlot(plot, state.selectedPlotId === plot.id)).join('')}
  </div>
`;

const renderPlot = (plot, selected) => {
  const crop = getCropById(plot.crop);
  const building = getBuildingById(plot.building);
  const animal = getLivestockById(plot.livestock);

  return `
    <button class="plot ${plot.owned ? 'owned' : 'locked'} ${selected ? 'selected' : ''}" data-plot="${plot.id}" style="--rarity:${rarityColor(plot.rarity)}">
      <span class="plot-status">${plot.owned ? 'Owned' : 'Available'}</span>
      <strong>${plot.id}</strong>
      <small>${plot.type}</small>
      <div class="plot-items">
        ${crop ? `<span>${crop.icon} ${crop.name}</span>` : '<span>🌱 Empty field</span>'}
        ${building ? `<span>${building.icon} ${building.name}</span>` : '<span>➕ Build slot</span>'}
        ${animal ? `<span>${animal.icon} ${animal.name}</span>` : '<span>🐾 Livestock slot</span>'}
      </div>
      ${!plot.owned ? '<em>Buy New Land</em>' : '<em>Collect</em>'}
    </button>
  `;
};

const rarityColor = (rarity) =>
  ({ Common: '#93c572', Uncommon: '#38d996', Rare: '#46b4ff', Epic: '#b56cff', Legendary: '#ffc857' })[rarity] ?? '#ffc857';

const renderRightPanel = (state) => {
  const selectedPlot = getSelectedPlot(state);
  const panel = {
    overview: renderActivityPanel(state),
    plots: renderLandPanel(selectedPlot),
    buildings: renderBuildingPanel(),
    livestock: renderLivestockPanel(),
    resources: renderInventoryPanel(state),
    contracts: renderContractsPanel(),
    market: renderMarketPanel(state),
    events: renderEventPanel(state),
    settings: renderSettingsPanel(),
  }[state.activeView];

  return `<aside class="right-panel">${panel}</aside>`;
};

const renderActivityPanel = (state) => `
  <h2>Farm Activity</h2>
  <p class="panel-copy">Avatars keep the farm alive with clear jobs, timers, and progress.</p>
  <div class="activity-list">
    ${state.activity
      .map(
        (worker) => `
          <article class="worker-card">
            <span>${worker.icon}</span>
            <div>
              <strong>${worker.name}</strong>
              <p>${worker.task} — ${worker.target}</p>
              <meter min="0" max="100" value="${worker.progress}"></meter>
            </div>
          </article>
        `,
      )
      .join('')}
  </div>
`;

const renderLandPanel = (plot) => `
  <h2>Buy New Land</h2>
  <p class="panel-copy">Expand Your Territory with glowing NFA purchase zones and verified plot details.</p>
  <div class="detail-card">
    <strong>${plot.id}</strong>
    <span>${plot.type}</span>
    <span>${plot.rarity} · ${plot.status}</span>
    <span>Yield Bonus: +${(getPlotBonus(plot) * 100).toFixed(1)}%</span>
  </div>
  ${plot.owned ? `<button class="primary-action" data-collect="${plot.id}">Collect from Plot</button>` : `<button class="primary-action" data-buy-plot="${plot.id}">Expand Now — 750 Coins</button>`}
`;

const renderBuildingPanel = () => `
  <h2>Choose a Building</h2>
  <p class="panel-copy">Place buildings on owned NFA plots to unlock storage, production, and community functions.</p>
  <div class="catalog-list">
    ${buildingCatalog
      .map(
        (building) => `
          <button class="catalog-card" data-building="${building.id}">
            <span>${building.icon}</span>
            <strong>${building.name}</strong>
            <small>${building.description}</small>
            <em>${building.cost} coins · ${building.slots} slots</em>
          </button>
        `,
      )
      .join('')}
  </div>
`;

const renderLivestockPanel = () => `
  <h2>Choose Livestock</h2>
  <p class="panel-copy">Buy & Place animals to collect eggs, milk, wool, feathers, and steady income.</p>
  <div class="catalog-list">
    ${livestockCatalog
      .map(
        (animal) => `
          <button class="catalog-card" data-livestock="${animal.id}">
            <span>${animal.icon}</span>
            <strong>${animal.name}</strong>
            <small>${animal.description}</small>
            <em>${animal.cost} coins · ${animal.product}</em>
          </button>
        `,
      )
      .join('')}
  </div>
`;

const renderInventoryPanel = (state) => `
  <h2>Inventory</h2>
  <p class="panel-copy">Soft currency, utility resources, and event currency are separated so the economy stays easy to tune.</p>
  <div class="inventory-grid">
    ${Object.entries(state.inventory)
      .map(([label, amount]) => `<span><strong>${amount}</strong>${label}</span>`)
      .join('')}
  </div>
`;

const renderContractsPanel = () => `
  <h2>Orders</h2>
  <p class="panel-copy">Complete crop orders, animal-product deliveries, and community contracts.</p>
  <article class="quest-card"><strong>Farm Stand Order</strong><span>12 Wheat + 4 Eggs</span><em>Reward: 240 coins</em></article>
  <article class="quest-card"><strong>Festival Basket</strong><span>5 Pumpkins + 3 Milk</span><em>Reward: 9 golden leaves</em></article>
`;

const renderMarketPanel = (state) => `
  <h2>Your NFA Portfolio</h2>
  <p class="panel-copy">Keep an eye on your NFA in the real world. Own. Monitor. Grow.</p>
  <div class="portfolio-list">
    ${state.plots
      .filter((plot) => plot.owned)
      .map((plot) => `<article><strong>${plot.id}</strong><span>${plot.type}</span><em>${plot.rarity} · Manage · Details</em></article>`)
      .join('')}
  </div>
`;

const renderEventPanel = (state) => `
  <h2>${state.event.name}</h2>
  <p class="panel-copy">Collect crops, eggs, and animal products to unlock gift boxes and seasonal rewards.</p>
  ${state.event.quests
    .map((quest) => `<article class="quest-card"><strong>${quest.label}</strong><meter min="0" max="100" value="${quest.progress}"></meter><em>${quest.reward}</em></article>`)
    .join('')}
`;

const renderSettingsPanel = () => `
  <h2>Game Framework</h2>
  <p class="panel-copy">Designed as a data-driven prototype: edit catalog data first, then extend systems.</p>
  <article class="quest-card"><strong>Community</strong><span>${brand.mission}</span></article>
  <article class="quest-card"><strong>Safety Note</strong><span>Rewards are framed as in-game utility until legal and financial integrations are fully handled.</span></article>
`;

const renderBottomBar = () => `
  <footer class="bottom-bar">
    ${quickActions.map((action) => `<button>${action}</button>`).join('')}
  </footer>
`;
