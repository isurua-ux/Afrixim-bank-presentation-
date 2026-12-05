import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInvestmentSummary,
  clampSlideIndex,
  countPopulatedKpis,
  createDefaultEditableState,
  formatLslForInput,
  formatLslFull,
  formatLslOrPlaceholder,
  normalizeInvestmentLines,
  parseLslInput,
} from './financialModel';

test('default investment lines preserve TO BE DETERMINED state without fabricated numbers', () => {
  const state = createDefaultEditableState();
  const summary = calculateInvestmentSummary(state.investmentLines);

  assert.equal(summary.totalConfirmedLsl, 0);
  assert.equal(summary.confirmedCount, 0);
  assert.equal(summary.totalLines, 10);
  assert.equal(summary.isFullyQuantified, false);
  assert.equal(formatLslOrPlaceholder(null), 'TO BE DETERMINED');
});

test('calculateInvestmentSummary computes totals, phase breakdown, and shares accurately', () => {
  const state = createDefaultEditableState();
  state.investmentLines[0].amountLsl = 2_000_000; // Phase 1
  state.investmentLines[1].amountLsl = 6_000_000; // Phase 1
  state.investmentLines[2].amountLsl = 2_000_000; // Phase 2

  const summary = calculateInvestmentSummary(state.investmentLines);
  assert.equal(summary.totalConfirmedLsl, 10_000_000);
  assert.equal(summary.confirmedCount, 3);
  assert.equal(summary.isFullyQuantified, false);
  assert.equal(summary.phaseTotals['Phase 1'], 8_000_000);
  assert.equal(summary.phaseTotals['Phase 2'], 2_000_000);
  assert.equal(summary.allocations[1].sharePercent, 60);
  assert.equal(summary.allocations[3].sharePercent, null);
});

test('parseLslInput handles millions shorthand, negative numbers like -20M, LSL prefixes, and invalid strings safely', () => {
  assert.equal(parseLslInput('20M'), 20_000_000);
  assert.equal(parseLslInput('20m'), 20_000_000);
  assert.equal(parseLslInput('1.5M'), 1_500_000);
  assert.equal(parseLslInput('20 million'), 20_000_000);
  assert.equal(parseLslInput('-20M'), -20_000_000);
  assert.equal(parseLslInput('-1.25M'), -1_250_000);
  assert.equal(parseLslInput('500K'), 500_000);
  assert.equal(parseLslInput('1.2B'), 1_200_000_000);
  assert.equal(parseLslInput('LSL 12,500,000'), 12_500_000);
  assert.equal(parseLslInput('  450000.6 '), 450_001);
  assert.equal(parseLslInput(''), null);
  assert.equal(parseLslInput('0'), null);
  assert.equal(parseLslInput('TBD'), null);
});

test('formatLslOrPlaceholder and formatLslForInput format millions cleanly in LSL', () => {
  assert.equal(formatLslOrPlaceholder(20_000_000), 'LSL 20M');
  assert.equal(formatLslOrPlaceholder(-20_000_000), 'LSL -20M');
  assert.equal(formatLslOrPlaceholder(1_500_000), 'LSL 1.5M');
  assert.equal(formatLslOrPlaceholder(1_234_567), 'LSL 1,234,567');
  assert.equal(formatLslOrPlaceholder(500_000), 'LSL 500,000');
  assert.equal(formatLslFull(20_000_000), 'LSL 20,000,000');
  assert.equal(formatLslForInput(20_000_000), '20M');
  assert.equal(formatLslForInput(-20_000_000), '-20M');
  assert.equal(formatLslForInput(1_500_000), '1.5M');
  assert.equal(formatLslForInput(450_000), '450000');
  assert.equal(formatLslForInput(null), '');
});

test('normalizeInvestmentLines migrates legacy amountUsd values seamlessly', () => {
  const state = createDefaultEditableState();
  const legacyLines = state.investmentLines.map((line, i) =>
    i === 0 ? { ...line, amountLsl: null, amountUsd: 20_000_000 } : line
  );
  const normalized = normalizeInvestmentLines(legacyLines);
  assert.equal(normalized[0].amountLsl, 20_000_000);
});

test('KPI counter and slide index clamping behave deterministically', () => {
  const state = createDefaultEditableState();
  assert.equal(countPopulatedKpis(state.kpis), 0);

  state.kpis[0].targetValue = '500';
  state.kpis[1].targetValue = '1,650';
  assert.equal(countPopulatedKpis(state.kpis), 2);

  assert.equal(clampSlideIndex(-4, 25), 0);
  assert.equal(clampSlideIndex(12, 25), 12);
  assert.equal(clampSlideIndex(99, 25), 24);
});
