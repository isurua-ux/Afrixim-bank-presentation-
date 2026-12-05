import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STANDALONE_STATE_MARKER,
  assetUrl,
  injectStateIntoStandaloneHtml,
} from './assetUrl';
import { createDefaultEditableState } from './financialModel';

test('assetUrl resolves embedded data URI when asset map override contains path', () => {
  const mockMap = {
    '/assets/qiotaa-crest.png': 'data:image/png;base64,AAAA',
  };
  assert.equal(assetUrl('/assets/qiotaa-crest.png', mockMap), 'data:image/png;base64,AAAA');
  assert.equal(assetUrl('/assets/other.png', mockMap), '/assets/other.png');
});

test('injectStateIntoStandaloneHtml embeds serialized editable state safely', () => {
  const template = `<!doctype html><html><script>window.__QIOTAA_INITIAL_STATE__ = ${STANDALONE_STATE_MARKER};</script></html>`;
  const state = createDefaultEditableState();
  state.institutionContact = 'Team </script> Maseru';

  const output = injectStateIntoStandaloneHtml(template, state);
  assert.equal(output.includes(STANDALONE_STATE_MARKER), false);
  assert.equal(output.includes('</script>'), true); // only the wrapper closing tag remains
  assert.equal(output.includes('Team \\u003c/script\\u003e Maseru'), true);
});
