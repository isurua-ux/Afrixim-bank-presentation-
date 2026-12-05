import test from 'node:test';
import assert from 'node:assert/strict';
import { createDefaultEditableState } from './financialModel.ts';
import {
  PRESENTER_VOICE_PERSONAS,
  buildSlideVoiceoverScript,
  formatLslForSpeech,
  getVoicePersona,
} from './voiceoverScripts.ts';

test('buildSlideVoiceoverScript returns rich spoken script for every slide 1..25 without letter-spelling Qiotaa', () => {
  const state = createDefaultEditableState();
  for (let slide = 1; slide <= 25; slide += 1) {
    const script = buildSlideVoiceoverScript(slide, state);
    assert.ok(script.length > 220, `Slide ${slide} script should be thorough`);
    assert.ok(!script.includes('undefined'), `Slide ${slide} must not contain undefined`);
    assert.ok(!script.includes('NaN'), `Slide ${slide} must not contain NaN`);
    assert.ok(!script.includes('Q-I-O-T-A-A'), `Slide ${slide} must not spell out Q-I-O-T-A-A`);
  }
  assert.match(buildSlideVoiceoverScript(1, state), /\bQiotaa\b/);
  assert.match(buildSlideVoiceoverScript(25, state), /\bQiotaa\b/);
});

test('formatLslForSpeech formats millions, billions, and placeholders naturally', () => {
  assert.equal(formatLslForSpeech(20_000_000), '20 million Lesotho Maloti');
  assert.equal(formatLslForSpeech(-20_000_000), 'minus 20 million Lesotho Maloti');
  assert.equal(formatLslForSpeech(35_500_000), '35.5 million Lesotho Maloti');
  assert.equal(formatLslForSpeech(500_000), '500 thousand Lesotho Maloti');
  assert.equal(formatLslForSpeech(null), 'to be determined');
});

test('Slides 20 and 23 reflect live LSL edits consistently', () => {
  const state = createDefaultEditableState();
  state.investmentLines[0].amountLsl = 25_000_000;
  state.investmentLines[1].amountLsl = 40_000_000;

  const s20 = buildSlideVoiceoverScript(20, state);
  const s23 = buildSlideVoiceoverScript(23, state);

  assert.match(s20, /25 million Lesotho Maloti/);
  assert.match(s20, /65 million Lesotho Maloti/);
  assert.match(s23, /25 million Lesotho Maloti/);
  assert.match(s23, /65 million Lesotho Maloti/);
});

test('Slide 18 reflects populated KPI targets when entered', () => {
  const state = createDefaultEditableState();
  state.kpis[0].targetValue = '500';
  const s18 = buildSlideVoiceoverScript(18, state);

  assert.match(s18, /1 of our ten core metrics/i);
  assert.match(s18, /confirmed target of 500/i);
});

test('PRESENTER_VOICE_PERSONAS includes both male and female documented Gemini TTS voices', () => {
  const ids = PRESENTER_VOICE_PERSONAS.map((v) => v.id);
  assert.deepEqual(ids, ['Charon', 'Fenrir', 'Puck', 'Kore', 'Zephyr']);
  assert.ok(PRESENTER_VOICE_PERSONAS.some((v) => v.gender === 'male'));
  assert.ok(PRESENTER_VOICE_PERSONAS.some((v) => v.gender === 'female'));
  assert.equal(getVoicePersona('unknown').id, 'Charon');
  assert.equal(getVoicePersona('Kore').id, 'Kore');
  assert.equal(getVoicePersona('Zephyr').gender, 'female');
});
