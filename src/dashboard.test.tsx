import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { Dashboard } from './dashboard'
import { parseDashboard } from './config'

const fixture = {
  schema_version: 1, title: 'Demo', default_view: 'home',
  views: [{ id: 'home', title: 'Overview', cards: [{
    type: 'controls', title: 'Devices', entities: [{ id: 'light.demo', label: 'Lamp' }],
  }] }],
}

test('rejects unsupported versions, duplicate views and unresolved defaults', () => {
  assert.throws(() => parseDashboard({ ...fixture, schema_version: 2 }), /schema_version/)
  assert.throws(() => parseDashboard({ ...fixture, views: [...fixture.views, ...fixture.views] }), /Duplicate/)
  assert.throws(() => parseDashboard({ ...fixture, default_view: 'missing' }), /default_view/)
})

test('rejects unknown card types and unsupported entity domains', () => {
  const [view] = fixture.views
  const [card] = view.cards
  for (const invalid of [{ ...card, type: 'unknown' }, { ...card, entities: [{ id: 'lock.demo', label: 'Lock' }] }]) {
    assert.throws(() => parseDashboard({ ...fixture, views: [{ ...view, cards: [invalid] }] }), /cards/)
  }
})

test('renders different configurations and disables missing entities', () => {
  const adapter = { state: () => undefined, set: async () => {} }
  for (const title of ['First fixture', 'Second fixture']) {
    const markup = renderToStaticMarkup(<Dashboard config={parseDashboard({ ...fixture, title })} adapter={adapter} />)
    assert.ok(markup.includes(title))
    assert.match(markup, /disabled=""/)
    assert.match(markup, /Unavailable/)
  }
})
