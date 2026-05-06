(function () {
  var WHATSAPP_NUMBER = '918800190599';

  function openWhatsApp(message) {
    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener');
  }

  function buildMessage(data) {
    return [
      'New Website Form Submission',
      'Service: ' + data.department,
      'Date: ' + data.date,
      'Time: ' + data.timeSlot,
      'Name: ' + data.fullName,
      'Phone: ' + data.phone,
      'Age: ' + data.age,
      'Gender: ' + data.gender,
      'Visit Type: ' + data.visitType,
      'Email: ' + (data.email || '-'),
      'Reason: ' + (data.reason || '-')
    ].join('\n');
  }

  function valueOf(form, name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? (el.value || '').trim() : '';
  }

  function validateStep1(form) {
    var department = valueOf(form, 'department');
    var date = valueOf(form, 'date');
    var timeSlot = valueOf(form, 'timeSlot');
    if (!department || !date || !timeSlot) return false;
    return true;
  }

  function validateStep2(form) {
    var fullName = valueOf(form, 'fullName');
    var phone = valueOf(form, 'phone');
    var age = valueOf(form, 'age');
    var gender = valueOf(form, 'gender');
    var visitType = valueOf(form, 'visitType');
    if (!fullName || !phone || !age || !gender || !visitType) return false;
    if (!/^[6-9]\d{9}$/.test(phone)) return false;
    return true;
  }

  function renderForm() {
    var hostForm =
      document.querySelector('form.mt-10') ||
      document.querySelector('main form');
    if (!hostForm) return;

    var container = document.createElement('div');
    container.className = 'mt-10 rounded-3xl bg-card border border-border p-6 md:p-10 shadow-card';
    container.innerHTML = '' +
      '<form id="new-appointment-form" class="space-y-6">' +
      '  <div id="step-1">' +
      '    <h3 class="font-display text-2xl text-deep-rose">Choose service, date and time</h3>' +
      '    <div class="grid sm:grid-cols-2 gap-4 mt-4">' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Service *</span>' +
      '        <select name="department" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm">' +
      '          <option value="">Select service</option>' +
      '          <option>Gynaecology & Obstetrics</option>' +
      '          <option>Pediatrics</option>' +
      '          <option>General Medicine</option>' +
      '          <option>Health Check-up</option>' +
      '          <option>Vaccination</option>' +
      '          <option>Super Speciality</option>' +
      '        </select>' +
      '      </label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Date *</span>' +
      '        <input type="date" name="date" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" />' +
      '      </label>' +
      '      <label class="sm:col-span-2"><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Time Slot *</span>' +
      '        <select name="timeSlot" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm">' +
      '          <option value="">Select time</option>' +
      '          <option>09:00 AM</option><option>09:30 AM</option><option>10:00 AM</option><option>10:30 AM</option>' +
      '          <option>11:00 AM</option><option>11:30 AM</option><option>12:00 PM</option><option>12:30 PM</option>' +
      '          <option>05:00 PM</option><option>05:30 PM</option><option>06:00 PM</option><option>06:30 PM</option>' +
      '          <option>07:00 PM</option><option>07:30 PM</option>' +
      '        </select>' +
      '      </label>' +
      '    </div>' +
      '  </div>' +
      '  <div id="step-2" style="display:none">' +
      '    <h3 class="font-display text-2xl text-deep-rose">Your details</h3>' +
      '    <div class="grid sm:grid-cols-2 gap-4 mt-4">' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Full Name *</span><input name="fullName" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" /></label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Phone *</span><input name="phone" required maxlength="10" class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" /></label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Age *</span><input type="number" name="age" min="0" max="120" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" /></label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Gender *</span><select name="gender" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"><option value="">Select gender</option><option>Female</option><option>Male</option><option>Other</option></select></label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Visit Type *</span><select name="visitType" required class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"><option value="">Select type</option><option>First visit</option><option>Follow-up</option></select></label>' +
      '      <label><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Email</span><input type="email" name="email" class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" /></label>' +
      '      <label class="sm:col-span-2"><span class="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Reason</span><textarea name="reason" rows="3" class="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm"></textarea></label>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">' +
      '    <button type="button" id="backBtn" class="btn-glass disabled:opacity-40" disabled>Back</button>' +
      '    <button type="button" id="continueBtn" class="btn-glass-primary">Continue</button>' +
      '    <button type="submit" id="submitBtn" class="btn-glass-primary" style="display:none">Confirm booking</button>' +
      '  </div>' +
      '</form>';

    hostForm.style.display = 'none';
    hostForm.setAttribute('aria-hidden', 'true');
    hostForm.parentNode.insertBefore(container, hostForm);

    var form = container.querySelector('#new-appointment-form');
    var step1 = container.querySelector('#step-1');
    var step2 = container.querySelector('#step-2');
    var backBtn = container.querySelector('#backBtn');
    var continueBtn = container.querySelector('#continueBtn');
    var submitBtn = container.querySelector('#submitBtn');
    var step = 1;

    continueBtn.addEventListener('click', function () {
      if (step === 1) {
        if (!validateStep1(form)) {
          alert('Please select service, date and time.');
          return;
        }
        step = 2;
        step1.style.display = 'none';
        step2.style.display = '';
        backBtn.disabled = false;
        continueBtn.style.display = 'none';
        submitBtn.style.display = '';
      }
    });

    backBtn.addEventListener('click', function () {
      if (step === 2) {
        step = 1;
        step1.style.display = '';
        step2.style.display = 'none';
        backBtn.disabled = true;
        continueBtn.style.display = '';
        submitBtn.style.display = 'none';
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep2(form)) {
        alert('Please fill all required details correctly.');
        return;
      }

      var data = {
        department: valueOf(form, 'department'),
        date: valueOf(form, 'date'),
        timeSlot: valueOf(form, 'timeSlot'),
        fullName: valueOf(form, 'fullName'),
        phone: valueOf(form, 'phone'),
        age: valueOf(form, 'age'),
        gender: valueOf(form, 'gender'),
        visitType: valueOf(form, 'visitType'),
        email: valueOf(form, 'email'),
        reason: valueOf(form, 'reason')
      };

      openWhatsApp(buildMessage(data));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderForm);
  } else {
    renderForm();
  }
})();
