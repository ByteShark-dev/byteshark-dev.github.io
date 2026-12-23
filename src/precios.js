import { mountPage } from './app.js';
import { renderPricingPage, initPricing } from './components/CommercialPages.js';
mountPage({ pageKey:'pricing',render:renderPricingPage,onMount:initPricing });
