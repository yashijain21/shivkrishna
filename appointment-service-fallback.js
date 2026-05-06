(function () {
  function getGroup() {
    return document.querySelector('form [role="radiogroup"]');
  }

  function getSelectedLabel(group) {
    if (!group) return null;
    return (
      group.querySelector('label:has(button[data-state="checked"])') ||
      group.querySelector('label:has(input[type="radio"]:checked)') ||
      group.querySelector('label.bg-primary-soft')
    );
  }

  function setServiceSelection(group, selectedLabel) {
    var labels = Array.prototype.slice.call(group.querySelectorAll('label'));
    labels.forEach(function (label) {
      var btn = label.querySelector('button[role="radio"]');
      var input = label.querySelector('input[type="radio"]');
      var isSelected = label === selectedLabel;

      if (btn) {
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        btn.setAttribute('data-state', isSelected ? 'checked' : 'unchecked');
      }

      if (input) {
        input.checked = isSelected;
        if (!input.name) input.name = 'department';
      }

      label.classList.toggle('border-primary', isSelected);
      label.classList.toggle('bg-primary-soft', isSelected);
      label.classList.toggle('ring-1', isSelected);
      label.classList.toggle('ring-primary/40', isSelected);
    });
  }

  function syncToReactRadio(label) {
    if (!label) return;
    var radioButton = label.querySelector('button[role="radio"]');
    if (!radioButton || radioButton.disabled) return;

    // This is the key: trigger Radix/React onValueChange path.
    radioButton.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }

  function onLabelClick(event) {
    var label = event.target.closest('label');
    if (!label) return;

    var group = label.closest('[role="radiogroup"]');
    if (!group) return;

    var form = group.closest('form');
    if (!form) return;

    setServiceSelection(group, label);
    syncToReactRadio(label);
  }

  function onContinueClick(event) {
    var btn = event.target.closest('button');
    if (!btn) return;
    if ((btn.textContent || '').replace(/\s+/g, ' ').trim() !== 'Continue') return;

    var group = getGroup();
    if (!group) return;

    var selected = getSelectedLabel(group);
    if (selected) {
      setServiceSelection(group, selected);
      syncToReactRadio(selected);
    }
  }

  document.addEventListener('click', onLabelClick, true);
  document.addEventListener('click', onContinueClick, true);
})();