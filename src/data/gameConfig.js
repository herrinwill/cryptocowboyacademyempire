export const brand = {
  gameName: 'Pioneer Acres',
  tagline: 'Land you truly own.',
  sponsor: 'Sponsored & Run By LiquidManzana',
  creator: 'A creation of Innit2winniTgaming',
  mission: 'Building community online that transcends to real world changes.',
  eventCallout: 'Gather. Collect. Grow.',
};

export const resources = [
  { id: 'coins', label: 'Coins', icon: '🪙', startingAmount: 12450 },
  { id: 'gems', label: 'Gems', icon: '💎', startingAmount: 220 },
  { id: 'leaves', label: 'Leaves', icon: '🍂', startingAmount: 85 },
  { id: 'water', label: 'Water', icon: '💧', startingAmount: 140 },
  { id: 'wood', label: 'Wood', icon: '🪵', startingAmount: 64 },
  { id: 'tokens', label: 'Tokens', icon: '✨', startingAmount: 18 },
];

export const cropCatalog = [
  { id: 'corn', name: 'Corn', icon: '🌽', growthMinutes: 15, water: 2, yield: 4, marketValue: 12, seasonalBonus: 1.05 },
  { id: 'wheat', name: 'Wheat', icon: '🌾', growthMinutes: 10, water: 1, yield: 5, marketValue: 8, seasonalBonus: 1.1 },
  { id: 'carrots', name: 'Carrots', icon: '🥕', growthMinutes: 20, water: 2, yield: 3, marketValue: 16, seasonalBonus: 1.0 },
  { id: 'pumpkins', name: 'Pumpkins', icon: '🎃', growthMinutes: 45, water: 4, yield: 2, marketValue: 45, seasonalBonus: 1.35 },
  { id: 'sunflowers', name: 'Sunflowers', icon: '🌻', growthMinutes: 30, water: 3, yield: 3, marketValue: 26, seasonalBonus: 1.2 },
  { id: 'tomatoes', name: 'Tomatoes', icon: '🍅', growthMinutes: 25, water: 3, yield: 4, marketValue: 20, seasonalBonus: 1.0 },
];

export const buildingCatalog = [
  { id: 'barn', name: 'Barn', icon: '🏚️', cost: 650, slots: 2, description: 'Stores harvest crates and unlocks bigger delivery orders.' },
  { id: 'coop', name: 'Chicken Coop', icon: '🐔', cost: 420, slots: 1, description: 'Collect eggs regularly and start the livestock loop.' },
  { id: 'greenhouse', name: 'Greenhouse', icon: '🏡', cost: 980, slots: 2, description: 'Grow crops all year round with a small yield boost.' },
  { id: 'silo', name: 'Silo', icon: '🛢️', cost: 540, slots: 1, description: 'Raises feed and wheat storage capacity.' },
  { id: 'market-stall', name: 'Marketplace Stall', icon: '🧺', cost: 760, slots: 1, description: 'Sell produce and view seasonal NFA offers.' },
  { id: 'community-coop', name: 'Community Co-op', icon: '🤝', cost: 1200, slots: 3, description: 'Invite visitors and contribute to shared harvest goals.' },
];

export const livestockCatalog = [
  { id: 'chicken', name: 'Chicken', icon: '🐓', cost: 120, product: 'Eggs', productionMinutes: 8, description: 'Lays eggs regularly.' },
  { id: 'cow', name: 'Cow', icon: '🐄', cost: 550, product: 'Milk', productionMinutes: 25, description: 'Provides milk and steady income.' },
  { id: 'sheep', name: 'Sheep', icon: '🐑', cost: 460, product: 'Wool', productionMinutes: 30, description: 'Produces wool for workshop contracts.' },
  { id: 'goat', name: 'Goat', icon: '🐐', cost: 380, product: 'Milk / Cheese', productionMinutes: 22, description: 'Versatile livestock for food chains.' },
  { id: 'pig', name: 'Pig', icon: '🐖', cost: 340, product: 'Growth Income', productionMinutes: 40, description: 'Generates value through pasture growth.' },
];

export const plotRarities = {
  Common: { glow: 'soft', yieldBonus: 0.03, color: '#93c572' },
  Uncommon: { glow: 'fresh', yieldBonus: 0.07, color: '#38d996' },
  Rare: { glow: 'river', yieldBonus: 0.127, color: '#46b4ff' },
  Epic: { glow: 'violet', yieldBonus: 0.18, color: '#b56cff' },
  Legendary: { glow: 'golden', yieldBonus: 0.25, color: '#ffc857' },
};

export const initialPlots = [
  { id: 'NFA-48291', type: 'River Acres', rarity: 'Rare', status: 'Verified', x: 1, y: 1, owned: true, crop: 'pumpkins', building: 'barn', livestock: null },
  { id: 'NFA-48292', type: 'Meadow Lot', rarity: 'Common', status: 'Verified', x: 2, y: 1, owned: true, crop: 'wheat', building: null, livestock: 'chicken' },
  { id: 'NFA-48293', type: 'Sunset Field', rarity: 'Uncommon', status: 'Verified', x: 3, y: 1, owned: true, crop: 'sunflowers', building: 'coop', livestock: null },
  { id: 'NFA-48294', type: 'Golden Pasture', rarity: 'Epic', status: 'Verified', x: 1, y: 2, owned: true, crop: null, building: null, livestock: 'cow' },
  { id: 'NFA-48295', type: 'Market Bend', rarity: 'Rare', status: 'Available', x: 2, y: 2, owned: false, crop: null, building: null, livestock: null },
  { id: 'NFA-48296', type: 'Festival Ridge', rarity: 'Legendary', status: 'Available', x: 3, y: 2, owned: false, crop: null, building: null, livestock: null },
  { id: 'NFA-48297', type: 'Oak Hollow', rarity: 'Common', status: 'Available', x: 1, y: 3, owned: false, crop: null, building: null, livestock: null },
  { id: 'NFA-48298', type: 'Pumpkin Row', rarity: 'Uncommon', status: 'Available', x: 2, y: 3, owned: false, crop: null, building: null, livestock: null },
  { id: 'NFA-48299', type: 'Co-op Corner', rarity: 'Epic', status: 'Available', x: 3, y: 3, owned: false, crop: null, building: null, livestock: null },
];

export const avatarTasks = [
  { name: 'Emma', task: 'Watering Crops', target: 'Vegetable Plot 3', progress: 72, icon: '🧑‍🌾' },
  { name: 'Liam', task: 'Feeding Chickens', target: 'Coop 1', progress: 48, icon: '👨‍🌾' },
  { name: 'Noah', task: 'Feeding Cows', target: 'Pasture 2', progress: 64, icon: '🧑‍🔧' },
  { name: 'Olivia', task: 'Harvesting', target: 'Pumpkin Patch', progress: 88, icon: '👩‍🌾' },
  { name: 'Sophia', task: 'Carrying Produce', target: 'To Storage', progress: 36, icon: '🧺' },
];

export const eventConfig = {
  name: 'Seasonal Harvest Event',
  theme: 'Autumn harvest festival',
  cta: 'Join the Seasonal Harvest Event now!',
  rewards: ['Golden harvest tokens', 'Autumn decorations', 'Rare livestock', 'Gift boxes', 'NFA plot upgrades'],
  quests: [
    { label: 'Harvest 20 pumpkins', reward: '+12 golden leaves', progress: 65 },
    { label: 'Collect 10 eggs', reward: '+1 gift box key', progress: 40 },
    { label: 'Help 3 neighbors', reward: '+150 festival points', progress: 20 },
  ],
};
