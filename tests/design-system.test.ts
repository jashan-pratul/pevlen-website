import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

function hexToRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = hexToRelativeLuminance(fgHex);
  const l2 = hexToRelativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('PEVLEN Color System — WCAG 2.2 AA Contrast Audit', () => {
  const tokensCss = fs.readFileSync(
    path.resolve(__dirname, '../src/styles/tokens.css'),
    'utf-8',
  );

  const primitives = new Map<string, string>();
  for (const match of tokensCss.matchAll(/(--p-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6});/g)) {
    const [, name, hex] = match;
    if (name && hex) primitives.set(name, hex);
  }

  const getPrimitive = (name: string): string => {
    const value = primitives.get(name);
    if (!value) throw new Error(`Missing primitive token ${name}`);
    return value;
  };

  it('meets >= 4.5:1 AA contrast for all Deep-Black & Silver-White dark-mode text pairs', () => {
    const darkBgs = [
      getPrimitive('--p-black-950'), // --bg-canvas
      getPrimitive('--p-charcoal-900'), // --bg-subtle
      getPrimitive('--p-charcoal-850'), // --bg-surface
      getPrimitive('--p-charcoal-800'), // --bg-inset
    ];
    const darkTexts = [
      getPrimitive('--p-silver-100'), // --text-primary
      getPrimitive('--p-silver-300'), // --text-secondary
      getPrimitive('--p-silver-400'), // --text-muted
    ];

    for (const bg of darkBgs) {
      for (const fg of darkTexts) {
        expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
      }
    }

    // Primary CTA button contrast in Dark mode
    expect(
      contrastRatio(getPrimitive('--p-black-950'), getPrimitive('--p-silver-100')),
    ).toBeGreaterThanOrEqual(15);

    // Product & electric-blue signature pills in Dark mode
    expect(
      contrastRatio(getPrimitive('--p-teal-300'), getPrimitive('--p-teal-900')),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrastRatio(getPrimitive('--p-eblue-300'), getPrimitive('--p-eblue-900')),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('enforces permanent dark mode only with zero light-theme selectors or tokens', () => {
    expect(tokensCss).toContain('color-scheme: dark;');
    expect(tokensCss).not.toContain('color-scheme: light');
    expect(tokensCss).not.toContain("[data-theme='light']");
    expect(tokensCss).not.toContain('[data-theme="light"]');
  });

  it('meets >= 3.0:1 WCAG 1.4.11 non-text contrast for input control borders and electric-blue focus rings', () => {
    // Dark mode control boundary & electric-blue focus ring
    expect(
      contrastRatio(getPrimitive('--p-steel-500'), getPrimitive('--p-black-950')),
    ).toBeGreaterThanOrEqual(3.0);
    expect(
      contrastRatio(getPrimitive('--p-steel-500'), getPrimitive('--p-charcoal-850')),
    ).toBeGreaterThanOrEqual(3.0);
    expect(
      contrastRatio(getPrimitive('--p-eblue-300'), getPrimitive('--p-black-950')),
    ).toBeGreaterThanOrEqual(3.0);
  });
});
