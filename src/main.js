import { createInitialState } from './systems/gameState.js';
import { renderApp } from './systems/render.js';

let state = createInitialState();

const dispatch = (action) => {
  if (action.type === 'view') {
    state = { ...state, activeView: action.view };
  }

  if (action.type === 'selectPlot') {
    state = { ...state, selectedPlotId: action.plotId, activeView: state.activeView === 'overview' ? 'plots' : state.activeView };
  }

  if (action.type === 'replaceState') {
    state = action.state;
  }

  renderApp(state, dispatch);
};

renderApp(state, dispatch);
