import type { PresentationEditableState } from '../data/presentationTypes';

export const STANDALONE_STATE_MARKER = '/*__QIOTAA_INITIAL_STATE_JSON__*/null';

export interface StandaloneGlobals {
  __QIOTAA_ASSET_MAP__?: Record<string, string>;
  __QIOTAA_INITIAL_STATE__?: PresentationEditableState | null;
}

export function assetUrl(path: string, mapOverride?: Record<string, string>): string {
  if (mapOverride && mapOverride[path]) {
    return mapOverride[path];
  }
  if (typeof window !== 'undefined') {
    const globals = window as unknown as StandaloneGlobals;
    if (globals.__QIOTAA_ASSET_MAP__ && globals.__QIOTAA_ASSET_MAP__[path]) {
      return globals.__QIOTAA_ASSET_MAP__[path];
    }
  }
  return path;
}

export function injectStateIntoStandaloneHtml(
  templateHtml: string,
  state: PresentationEditableState
): string {
  const safeJson = JSON.stringify(state)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  if (templateHtml.includes(STANDALONE_STATE_MARKER)) {
    return templateHtml.replace(STANDALONE_STATE_MARKER, safeJson);
  }

  const fallbackRegex = /window\.__QIOTAA_INITIAL_STATE__\s*=\s*[\s\S]*?;/;
  if (fallbackRegex.test(templateHtml)) {
    return templateHtml.replace(
      fallbackRegex,
      `window.__QIOTAA_INITIAL_STATE__ = ${safeJson};`
    );
  }

  return templateHtml;
}
