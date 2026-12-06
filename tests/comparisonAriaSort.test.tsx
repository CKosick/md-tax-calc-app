import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/react';
import { VehicleTaxComparisonTables } from '../src/components/VehicleTaxComparisonTables';
import { getComparisonDataset } from '../src/lib/stateComparison';

afterEach(() => cleanup());

const renderTables = () => {
  const dataset = getComparisonDataset();
  return render(
    <VehicleTaxComparisonTables
      initialHeroRows={dataset.heroRows}
      initialTaxRateRows={dataset.taxRateRows}
      initialTitleFeeRows={dataset.titleFeeRows}
    />
  );
};

const headers = (sectionId: string) => [...document.querySelectorAll(`#${sectionId} thead th`)] as HTMLTableCellElement[];
const header = (sectionId: string, name: string) => headers(sectionId).find((th) => th.querySelector('button span')?.textContent === name)!;
const sorted = (sectionId: string) => headers(sectionId).filter((th) => th.hasAttribute('aria-sort'));

describe('Comparison tables: sort state in aria-sort', () => {
  it('each table starts with only its Rank header carrying aria-sort="ascending"', () => {
    renderTables();
    for (const id of ['total-cost-ranking', 'tax-rate-ranking', 'title-fee-ranking']) {
      expect(sorted(id)).toEqual([header(id, 'Rank')]);
      expect(header(id, 'Rank').getAttribute('aria-sort')).toBe('ascending');
    }
  });

  it('re-sorting flips the direction and moves aria-sort to the new column', () => {
    renderTables();
    const id = 'total-cost-ranking';
    fireEvent.click(header(id, 'Rank').querySelector('button')!);
    expect(header(id, 'Rank').getAttribute('aria-sort')).toBe('descending');

    fireEvent.click(header(id, 'Total cost').querySelector('button')!);
    expect(sorted(id)).toEqual([header(id, 'Total cost')]);
    expect(header(id, 'Total cost').getAttribute('aria-sort')).toBe('ascending');
    expect(header(id, 'Rank').hasAttribute('aria-sort')).toBe(false);

    // The other tables keep their own sort state
    expect(header('tax-rate-ranking', 'Rank').getAttribute('aria-sort')).toBe('ascending');
  });

  it('the arrows are aria-hidden; the button names keep the column name and the sorted one says its direction', () => {
    renderTables();
    const id = 'title-fee-ranking';
    for (const th of headers(id).filter((h) => h.querySelector('button'))) {
      for (const glyph of [...th.querySelectorAll('span')].filter((s) => /[↕▲▼]/.test(s.textContent ?? ''))) {
        expect(glyph.getAttribute('aria-hidden')).toBe('true');
      }
    }
    const rankButton = header(id, 'Rank').querySelector('button')!;
    expect(rankButton.querySelector('.sr-only')?.textContent).toBe(', sorted ascending');
    fireEvent.click(rankButton);
    expect(rankButton.querySelector('.sr-only')?.textContent).toBe(', sorted descending');
    const stateButton = header(id, 'State').querySelector('button')!;
    expect(stateButton.querySelector('.sr-only')).toBeNull();
    expect(stateButton.textContent).toContain('State');
  });

  it('headers that cannot be sorted carry no aria-sort', () => {
    renderTables();
    const plain = [...document.querySelectorAll('thead th')].filter((th) => !th.querySelector('button'));
    expect(plain.length).toBeGreaterThan(0);
    for (const th of plain) expect(th.hasAttribute('aria-sort')).toBe(false);
  });
});
