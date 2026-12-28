import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPageContent, getPageStructuredData } from '../src/config/site.js';
import { renderHomePage } from '../src/components/HomePage.js';

test('ByteShark home describes Aphidex for both games', () => {
  for (const locale of ['es', 'en']) {
    const content = getPageContent('home', locale);
    const product = content.collections.ownSoftware.find(item => item.slug === 'aphidex');
    assert.match(product.description, /Grounded and Grounded 2|Grounded y Grounded 2/);
    assert.match(product.tags.join(' '), /pt-BR/);
    assert.ok(renderHomePage(content).includes(product.description));
    const app = getPageStructuredData('home', locale)['@graph'].find(item => item['@type'] === 'SoftwareApplication');
    assert.equal(app.url, 'https://aphidex.byteshark.app/');
    assert.deepEqual(app.inLanguage, ['es', 'en', 'ru', 'pt-BR']);
  }
});

test('Pages pins the reviewed standalone source', async () => {
  const workflow = await readFile('.github/workflows/deploy.yml', 'utf8');
  assert.match(workflow, /repository: ByteShark-dev\/aphidex-web\s+ref: 58d47f8b174888eb688f70d5fe926a858a0f0b17/);
  assert.match(workflow, /cp -a aphidex-source\/dist\/\. dist\/aphidex\//);
});
