(function () {
  var WHATSAPP_NUMBER = '918800190599';

  function textOf(el) {
    return (el && (el.textContent || el.innerText) || '').replace(/\s+/g, ' ').trim();
  }

  function getFieldLabel(field) {
    if (!field) return '';
    if (field.name) return field.name;

    var id = field.id;
    if (id) {
      var byFor = document.querySelector('label[for="' + id.replace(/"/g, '\\"') + '"]');
      var labelText = textOf(byFor);
      if (labelText) return labelText;
    }

    var parentLabel = field.closest('label');
    if (parentLabel) {
      var spanInLabel = parentLabel.querySelector('span');
      var spanText = textOf(spanInLabel);
      if (spanText) return spanText;

      var parentLabelText = textOf(parentLabel);
      if (parentLabelText) return parentLabelText.split(/\s{2,}|\n/)[0].trim();
    }

    var placeholder = field.getAttribute('placeholder');
    if (placeholder) return placeholder;

    return field.type || field.tagName.toLowerCase();
  }

  function collectFormData(form) {
    var lines = [];
    var elements = Array.prototype.slice.call(form.elements || []);

    elements.forEach(function (field) {
      if (!field || field.disabled) return;
      if (!field.tagName) return;

      var tag = field.tagName.toLowerCase();
      var type = (field.type || '').toLowerCase();

      if (type === 'submit' || type === 'button' || type === 'reset' || type === 'file') return;
      if ((type === 'checkbox' || type === 'radio') && !field.checked) return;

      var value = '';
      if (tag === 'select') {
        value = field.options && field.selectedIndex >= 0 ? field.options[field.selectedIndex].text : field.value;
      } else {
        value = field.value;
      }

      value = (value || '').toString().trim();
      if (!value) return;

      var key = getFieldLabel(field);
      lines.push(key + ': ' + value);
    });

    return lines;
  }

  function isQuickBookForm(form) {
    if (!form) return false;
    var hasSelect = !!form.querySelector('select');
    var hasDate = !!form.querySelector('input[type="date"]');
    var hasTextarea = !!form.querySelector('textarea');
    return hasSelect && hasDate && !hasTextarea;
  }

  function getQuickBookMessage(form) {
    var serviceField = form.querySelector('select');
    var dateField = form.querySelector('input[type="date"]');

    var service = '';
    if (serviceField) {
      service = serviceField.options && serviceField.selectedIndex >= 0
        ? serviceField.options[serviceField.selectedIndex].text
        : serviceField.value;
    }

    var date = dateField ? (dateField.value || '').trim() : '';

    return [
      'New Website Form Submission',
      'Service: ' + (service || '-'),
      'Date: ' + (date || '-')
    ].join('\n');
  }

  function buildMessage(form, fields) {
    if (isQuickBookForm(form)) {
      return getQuickBookMessage(form);
    }

    var title = 'New Website Form Submission';
    var formHeading = form.querySelector('h1,h2,h3,legend');
    if (formHeading) {
      var headingText = textOf(formHeading);
      if (headingText) title = headingText + ' Submission';
    }

    var page = window.location.href;
    var body = [title, 'Page: ' + page, ''].concat(fields).join('\n');
    return body;
  }

  function openWhatsApp(message) {
    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener');
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;

    var fields = collectFormData(form);
    if (!fields.length) return;

    event.preventDefault();
    var message = buildMessage(form, fields);
    openWhatsApp(message);
  }, true);
})();
