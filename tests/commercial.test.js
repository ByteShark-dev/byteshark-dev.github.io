import test from 'node:test';
import assert from 'node:assert/strict';
import {catalog,allItems,quoteTotals,chosenItems} from '../src/config/commercial.js';
import {getPageContent,getPageStructuredData} from '../src/config/site.js';
import {renderPricingPage,renderReferralsPage} from '../src/components/CommercialPages.js';
import {renderHomePage} from '../src/components/HomePage.js';
test('catalog identifiers and prices are valid',()=>{
  assert.equal(new Set(allItems.map(i=>i[0])).size,allItems.length);
  assert.ok(allItems.every(i=>Number.isInteger(i[3])&&i[3]>=0));
  assert.equal(catalog.plans.length,3);
});
test('independent services and recurring amounts stay separate',()=>{
  assert.deepEqual(quoteTotals('none',['photos5','maps','hosting','maintenance']),{once:1440,month:299,year:1090});
});
test('plan inclusions and upgrades avoid double charges',()=>{
  assert.deepEqual(quoteTotals('business',['maps','maps-pro','gallery','form','form-pro','index','photos5','hosting']),{once:6940,month:0,year:1090});
  assert.deepEqual(quoteTotals('professional',['digital-basic','digital-pro']),{once:10490,month:0,year:0});
});
test('overlapping options do not stack',()=>{
  assert.deepEqual(chosenItems('none',['maps','maps-pro','local-pack','wa']).map(i=>i[0]),['local-pack']);
  assert.deepEqual(quoteTotals('none',['maintenance','maintenance-pro-year','maintenance-year']),{once:0,month:0,year:6490});
});
test('localized pages render canonical metadata and links',()=>{
  for(const l of ['es','en']){
    for(const [key,render,path] of [['pricing',renderPricingPage,'/precios/'],['referrals',renderReferralsPage,'/referidos/'],['home',renderHomePage,'/']]){
      const html=render(getPageContent(key,l));
      assert.ok(!html.includes('undefined'));
      assert.ok(html.includes('href="/precios/"') && html.includes('href="/referidos/"'));
      assert.equal(getPageStructuredData(key,l)['@graph'][2].url,'https://byteshark.app'+path);
      if(key==='pricing')assert.ok(html.includes('/ByteShark-Tarifario-2027.pdf'));
    }
  }
});

test('home showcases all seven services and links to matching catalog groups',()=>{
  for(const l of ['es','en']){
    const home=getPageContent('home',l);
    const html=renderHomePage(home);
    const pricing=renderPricingPage(getPageContent('pricing',l));
    assert.equal(home.page.services.items.length,7);
    assert.ok(html.includes('href="#services"'));
    assert.ok(html.includes(l==='es'?'Ciberseguridad':'Cybersecurity'));
    assert.ok(home.seo.description.includes(l==='es'?'ciberseguridad':'cybersecurity'));
    for(const group of ['security','audit','seo']){
      assert.ok(html.includes('href="/servicios/'+({security:'ciberseguridad',audit:'auditoria-digital',seo:'seo-local'}[group])+'/"'));
      assert.ok(pricing.includes('id="'+group+'"'));
    }
  }
});

test('footer removal is a one-time MXN 500 option with no recurring fee',()=>{
  assert.deepEqual(quoteTotals('none',['remove-credit']),{once:500,month:0,year:0});
  assert.deepEqual(quoteTotals('essential',['remove-credit']),{once:3790,month:0,year:0});
});
