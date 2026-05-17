import {
  avatarTasks,
  buildingCatalog,
  cropCatalog,
  eventConfig,
  initialPlots,
  livestockCatalog,
  plotRarities,
  resources,
} from '../data/gameConfig.js';

const createResourceMap = () =>
  Object.fromEntries(resources.map((resource) => [resource.id, resource.startingAmount]));

export const createInitialState = () => ({
  player: {
    level: 12,
    xp: 68,
    walletConnected: true,
    ownedPlotsLabel: '36 Plots Owned',
  },
  activeView: 'overview',
  selectedPlotId: initialPlots[0].id,
  resources: createResourceMap(),
  plots: structuredClone(initialPlots),
  inventory: {
    Eggs: 14,
    Milk: 6,
    Wheat: 31,
    Pumpkins: 9,
    Wood: 64,
  },
  activity: structuredClone(avatarTasks),
  event: structuredClone(eventConfig),
});

export const getSelectedPlot = (state) => state.plots.find((plot) => plot.id === state.selectedPlotId);

export const getOwnedPlots = (state) => state.plots.filter((plot) => plot.owned);

export const getPlotBonus = (plot) => plotRarities[plot.rarity]?.yieldBonus ?? 0;

export const getCropById = (cropId) => cropCatalog.find((crop) => crop.id === cropId);

export const getBuildingById = (buildingId) => buildingCatalog.find((building) => building.id === buildingId);

export const getLivestockById = (livestockId) => livestockCatalog.find((animal) => animal.id === livestockId);

export const buyPlot = (state, plotId) => {
  const plot = state.plots.find((item) => item.id === plotId);
  if (!plot || plot.owned) return state;

  return {
    ...state,
    selectedPlotId: plotId,
    resources: { ...state.resources, coins: Math.max(0, state.resources.coins - 750) },
    plots: state.plots.map((item) =>
      item.id === plotId ? { ...item, owned: true, status: 'Verified' } : item,
    ),
  };
};

export const plantCrop = (state, cropId) => ({
  ...state,
  resources: { ...state.resources, water: Math.max(0, state.resources.water - 2) },
  plots: state.plots.map((plot) =>
    plot.id === state.selectedPlotId && plot.owned ? { ...plot, crop: cropId } : plot,
  ),
});

export const placeBuilding = (state, buildingId) => {
  const building = getBuildingById(buildingId);
  return {
    ...state,
    resources: { ...state.resources, coins: Math.max(0, state.resources.coins - (building?.cost ?? 0)) },
    plots: state.plots.map((plot) =>
      plot.id === state.selectedPlotId && plot.owned ? { ...plot, building: buildingId } : plot,
    ),
  };
};

export const placeLivestock = (state, livestockId) => {
  const animal = getLivestockById(livestockId);
  return {
    ...state,
    resources: { ...state.resources, coins: Math.max(0, state.resources.coins - (animal?.cost ?? 0)) },
    plots: state.plots.map((plot) =>
      plot.id === state.selectedPlotId && plot.owned ? { ...plot, livestock: livestockId } : plot,
    ),
  };
};

export const collectFromPlot = (state, plotId = state.selectedPlotId) => {
  const plot = state.plots.find((item) => item.id === plotId);
  if (!plot?.owned) return state;

  const crop = getCropById(plot.crop);
  const animal = getLivestockById(plot.livestock);
  const cropReward = crop ? Math.round(crop.yield * crop.marketValue * (1 + getPlotBonus(plot))) : 0;
  const animalReward = animal ? Math.round(animal.cost * 0.08) : 0;
  const tokenReward = plot.rarity === 'Legendary' ? 3 : plot.rarity === 'Epic' ? 2 : 1;

  return {
    ...state,
    resources: {
      ...state.resources,
      coins: state.resources.coins + cropReward + animalReward,
      leaves: state.resources.leaves + tokenReward,
    },
    inventory: {
      ...state.inventory,
      ...(crop ? { [crop.name]: (state.inventory[crop.name] ?? 0) + crop.yield } : {}),
      ...(animal ? { [animal.product]: (state.inventory[animal.product] ?? 0) + 1 } : {}),
    },
  };
};
