import { receipt } from './receipt';
import type { Dictionary } from '../i18n/dictionary';

function controls(id: string, select: (index: number) => void) {
  document.getElementById(id)!.hidden = false;
  const buttons = document.querySelectorAll<HTMLButtonElement>(`#${id} button`);
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      select(index);
    });
  });
}

const slides = document.querySelectorAll<HTMLElement>('#tour article');
slides.forEach((slide, i) => {
  slide.hidden = i !== 0;
});
controls('screens', (index) => {
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
  });
});

const element = (id: string) => document.getElementById(id)!;
const { scenarios, names, error }: Pick<Dictionary['landing'], 'scenarios' | 'names' | 'error'> =
  JSON.parse(element('try').dataset.demo!);
const amount = document.querySelector<HTMLInputElement>('#amount')!;
const minus = document.querySelector<HTMLButtonElement>('#minus')!;
const plus = document.querySelector<HTMLButtonElement>('#plus')!;
const result = element('result');
let scenario = scenarios[0]!;
let count = scenario.count;
amount.disabled = false;

function render() {
  minus.disabled = count <= 2;
  plus.disabled = count >= names.length;
  element('count').textContent = String(count);
  const invalid = !amount.validity.valid || !Number.isInteger(amount.valueAsNumber);
  amount.setAttribute('aria-invalid', String(invalid));
  result.replaceChildren();
  if (invalid) {
    result.textContent = error;
    return;
  }

  const rows = receipt(scenario, names, amount.valueAsNumber, count);
  rows.forEach((row, index) => {
    const line = document.createElement('span');
    line.className = index === rows.length - 1 ? 'row total' : 'row';
    const money = document.createElement('b');
    money.textContent = row.money;
    line.append(row.label, money);
    result.append(line);
  });
}

controls('modes', (index) => {
  scenario = scenarios[index]!;
  count = scenario.count;
  element('receipt-title').textContent = scenario.title;
  element('unit').textContent = scenario.unit;
  element('hint').textContent = scenario.hint;
  element('people').hidden = !!scenario.loan;
  amount.value = String(scenario.amount);
  render();
});
amount.addEventListener('input', render);
minus.addEventListener('click', () => {
  count--;
  render();
});
plus.addEventListener('click', () => {
  count++;
  render();
});
render();
