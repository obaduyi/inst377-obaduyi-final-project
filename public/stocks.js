document.addEventListener('DOMContentLoaded', loadStocks);

async function loadStocks() {
  const status = document.querySelector('#status');
  try {
    const [externalResponse, savedResponse] = await Promise.all([
      fetch('/api/external-stocks'),
      fetch('/api/saved-stocks')
    ]);
    if (!externalResponse.ok) throw new Error('External provider request failed');
    if (!savedResponse.ok) throw new Error('Database request failed');
    const external = await externalResponse.json();
    const saved = await savedResponse.json();
    const stocks = external.results || [];
    renderStocks(stocks);
    renderSaved(saved.results || []);
    renderChart(stocks);
    status.textContent = 'Data loaded.';
  } catch (error) {
    status.textContent = error.message;
  }
}

function renderStocks(stocks) {
  document.querySelector('#stock-list').innerHTML = stocks.map((stock) => `
    <article class="stock-card">
      <h3>${escapeHtml(stock.ticker || 'Unknown')}</h3>
      <p>Mentions: ${Number(stock.mentions || 0)}</p>
      <button type="button" data-ticker="${escapeHtml(stock.ticker || '')}" data-mentions="${Number(stock.mentions || 0)}">Save ticker</button>
    </article>
  `).join('');
  document.querySelectorAll('.stock-card button').forEach((button) => {
    button.addEventListener('click', () => saveStock(button.dataset.ticker, Number(button.dataset.mentions)));
  });
  document.querySelector('#stock-slides').innerHTML = stocks.slice(0, 5).map((stock) => `
    <div class="swiper-slide"><strong>${escapeHtml(stock.ticker || 'Unknown')}</strong><br>${Number(stock.mentions || 0)} mentions</div>
  `).join('');
  new Swiper('.swiper', { slidesPerView: 1, loop: true, autoplay: { delay: 3000 } });
}

async function saveStock(ticker, mentions) {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('/api/save-stock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticker, mentions })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to save ticker');
    status.textContent = `${ticker} saved.`;
    const savedResponse = await fetch('/api/saved-stocks');
    const saved = await savedResponse.json();
    renderSaved(saved.results || []);
  } catch (error) {
    status.textContent = error.message;
  }
}

function renderSaved(stocks) {
  document.querySelector('#saved-list').innerHTML = stocks.length
    ? stocks.map((stock) => `<li>${escapeHtml(stock.ticker)} — ${stock.mentions} mentions</li>`).join('')
    : '<li>No saved stocks yet.</li>';
}

function renderChart(stocks) {
  new Chart(document.querySelector('#stock-chart'), {
    type: 'bar',
    data: {
      labels: stocks.map((stock) => stock.ticker),
      datasets: [{ label: 'Mentions', data: stocks.map((stock) => Number(stock.mentions || 0)), backgroundColor: '#2d6a96' }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);
}
