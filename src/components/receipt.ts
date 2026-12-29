import type { Dictionary } from '../i18n/dictionary';

type Scenario = Dictionary['landing']['scenarios'][number];

/** Use the same minor-unit allocation for static HTML and interactive updates. */
export function receipt(scenario: Scenario, names: string[], amount: number, count: number) {
  const scale = scenario.currency === 'HK$' ? 100 : 1;
  const total = amount * scale;
  const base = Math.floor(total / count);
  const format = (value: number) => scenario.currency + (value / scale).toLocaleString('en-US');
  // The payer is first and gets the first leftover minor unit.
  const share = (index: number) => base + Number(index < total % count);
  const rows = scenario.loan
    ? []
    : names.slice(0, count).map((name, i) => ({ label: name, money: format(share(i)) }));
  rows.push({ label: scenario.result, money: format(scenario.loan ? total : total - share(0)) });
  return rows;
}
