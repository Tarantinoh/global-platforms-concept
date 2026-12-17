/* ============================================================
   Global Platforms — concept prototype
   Resource library filters (progressive enhancement)

   Without JavaScript every resource remains visible and readable.
   The filters, live result count and reset are enhancements.
   ============================================================ */

(function () {
  'use strict';

  var opportunityRoot = document.querySelector('[data-opportunity-filters]');
  if (opportunityRoot) {
    var opportunityButtons = Array.prototype.slice.call(
      document.querySelectorAll('[data-session-type]')
    );
    var opportunityCards = Array.prototype.slice.call(
      document.querySelectorAll('[data-opportunity-type]')
    );
    var opportunityStatus = document.querySelector('[data-opportunity-status]');

    function applyOpportunityFilter(type) {
      var visible = 0;

      opportunityCards.forEach(function (card) {
        var isVisible = type === 'all' || card.dataset.opportunityType === type;
        card.hidden = !isVisible;
        if (isVisible) visible += 1;
      });

      opportunityButtons.forEach(function (button) {
        button.setAttribute(
          'aria-pressed',
          button.dataset.sessionType === type ? 'true' : 'false'
        );
      });

      if (opportunityStatus) {
        opportunityStatus.textContent = visible +
          (visible === 1 ? ' opportunity shown.' : ' opportunities shown.');
      }
    }

    opportunityButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyOpportunityFilter(button.dataset.sessionType);
      });
    });

    applyOpportunityFilter('all');
  }

  var root = document.querySelector('[data-resource-filters]');
  if (!root) return;

  var searchInput = root.querySelector('#resource-search');
  var formatSelect = root.querySelector('#filter-format');
  var languageSelect = root.querySelector('#filter-language');
  var topicButtons = Array.prototype.slice.call(root.querySelectorAll('[data-topic]'));
  var resetButtons = Array.prototype.slice.call(document.querySelectorAll('[data-reset]'));
  var status = document.querySelector('[data-result-status]');
  var emptyState = document.querySelector('[data-empty-state]');
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-resource]'));

  var activeTopic = 'all';

  function normalise(value) {
    return (value || '').toString().toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function cardMatches(card, query, format, language) {
    if (activeTopic !== 'all' && card.dataset.topic !== activeTopic) return false;
    if (format !== 'all' && card.dataset.format !== format) return false;
    if (language !== 'all' && card.dataset.language !== language) return false;
    if (!query) return true;

    var haystack = normalise(card.textContent + ' ' + (card.dataset.search || ''));
    return query.split(' ').every(function (term) {
      return haystack.indexOf(term) !== -1;
    });
  }

  function applyFilters() {
    var query = normalise(searchInput.value);
    var format = formatSelect.value;
    var language = languageSelect.value;
    var visible = 0;

    cards.forEach(function (card) {
      var isVisible = cardMatches(card, query, format, language);
      card.hidden = !isVisible;
      if (isVisible) visible += 1;
    });

    status.textContent = visible +
      (visible === 1 ? ' resource shown.' : ' resources shown.');

    emptyState.hidden = visible !== 0;
  }

  topicButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeTopic = button.dataset.topic;
      topicButtons.forEach(function (other) {
        other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  searchInput.addEventListener('input', applyFilters);
  formatSelect.addEventListener('change', applyFilters);
  languageSelect.addEventListener('change', applyFilters);

  root.addEventListener('submit', function (event) {
    event.preventDefault();
    applyFilters();
  });

  resetButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeTopic = 'all';
      searchInput.value = '';
      formatSelect.value = 'all';
      languageSelect.value = 'all';
      topicButtons.forEach(function (other) {
        other.setAttribute('aria-pressed',
          other.dataset.topic === 'all' ? 'true' : 'false');
      });
      applyFilters();
      searchInput.focus();
    });
  });

  applyFilters();
})();