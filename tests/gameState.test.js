import assert from 'node:assert/strict';
import test from 'node:test';
import { buyPlot, collectFromPlot, createInitialState, getOwnedPlots, placeBuilding, plantCrop } from '../src/systems/gameState.js';

test('initial state starts with owned and available NFA plots', () => {
  const state = createInitialState();

  assert.equal(state.plots.length, 9);
  assert.equal(getOwnedPlots(state).length, 4);
  assert.equal(state.resources.coins, 12450);
});

test('buyPlot verifies an available NFA plot and deducts coins', () => {
  const state = createInitialState();
  const nextState = buyPlot(state, 'NFA-48295');
  const purchased = nextState.plots.find((plot) => plot.id === 'NFA-48295');

  assert.equal(purchased.owned, true);
  assert.equal(purchased.status, 'Verified');
  assert.equal(nextState.resources.coins, 11700);
});

test('plantCrop updates only the selected owned plot and uses water', () => {
  const state = { ...createInitialState(), selectedPlotId: 'NFA-48292' };
  const nextState = plantCrop(state, 'corn');

  assert.equal(nextState.plots.find((plot) => plot.id === 'NFA-48292').crop, 'corn');
  assert.equal(nextState.resources.water, 138);
});

test('placeBuilding charges the configured building cost', () => {
  const state = { ...createInitialState(), selectedPlotId: 'NFA-48292' };
  const nextState = placeBuilding(state, 'greenhouse');

  assert.equal(nextState.plots.find((plot) => plot.id === 'NFA-48292').building, 'greenhouse');
  assert.equal(nextState.resources.coins, 11470);
});

test('collectFromPlot pays crop, livestock, and event leaf rewards', () => {
  const state = createInitialState();
  const nextState = collectFromPlot(state, 'NFA-48291');

  assert.ok(nextState.resources.coins > state.resources.coins);
  assert.ok(nextState.resources.leaves > state.resources.leaves);
  assert.ok(nextState.inventory.Pumpkins > state.inventory.Pumpkins);
});
