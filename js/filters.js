// Table filters, shared by the All Talks and All Volunteering pages.
// Each <select id="f-NAME"> filters rows by their data-NAME attribute.
// A row can hold several values separated by "|", such as data-year="2024|2025".
{
  const form = document.querySelector('.fil');
  const selects = [...form.querySelectorAll('select')];
  const rows = [...document.querySelectorAll('tbody tr')];
  const table = document.querySelector('table');
  const emptyMessage = document.querySelector('.none');
  const count = document.getElementById('f-count');
  const clearButton = document.getElementById('f-clear');

  const matches = (row, select) => {
    const name = select.id.replace('f-', '');
    return !select.value || row.dataset[name].split('|').includes(select.value);
  };

  const applyFilters = () => {
    let shown = 0;
    for (const row of rows) {
      const isMatch = selects.every((select) => matches(row, select));
      row.hidden = !isMatch;
      if (isMatch) shown++;
    }
    for (const select of selects) select.classList.toggle('on', select.value !== '');
    clearButton.hidden = selects.every((select) => select.value === '');
    count.textContent = shown === 1 ? '1 result' : `${shown} results`;
    emptyMessage.hidden = shown > 0;
    table.hidden = shown === 0;
  };

  for (const select of selects) select.addEventListener('change', applyFilters);
  form.addEventListener('submit', (event) => event.preventDefault());
  clearButton.addEventListener('click', () => {
    for (const select of selects) select.value = '';
    applyFilters();
    selects[0].focus();
  });
  // Browsers can restore old filter values when someone comes back to the page.
  addEventListener('pageshow', applyFilters);
}
