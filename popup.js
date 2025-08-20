document.addEventListener('DOMContentLoaded', () => {
  loadFields();
  loadToggleState();

  document.getElementById('customForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fieldName = document.getElementById('fieldName').value.trim().toLowerCase();
    const fieldValue = document.getElementById('fieldValue').value.trim();

    if (!fieldName || !fieldValue) return;

    chrome.storage.local.get(['customFields'], (data) => {
      const customFields = data.customFields || {};
      customFields[fieldName] = fieldValue;

      chrome.storage.local.set({ customFields }, () => {
        document.getElementById('status').textContent = 'Field saved!';
        setTimeout(() => document.getElementById('status').textContent = '', 2000);
        loadFields();
        document.getElementById('customForm').reset();
      });
    });
  });

  document.getElementById('extensionToggle').addEventListener('change', (e) => {
    const isEnabled = e.target.checked;
    chrome.storage.local.set({ extensionEnabled: isEnabled }, () => {
      document.getElementById('status').textContent = isEnabled ? 'Extension Enabled' : 'Extension Disabled';
      setTimeout(() => document.getElementById('status').textContent = '', 2000);
    });
  });
});

function loadToggleState() {
  chrome.storage.local.get(['extensionEnabled'], (data) => {
    const enabled = data.extensionEnabled ?? true; 
    const toggle = document.getElementById('extensionToggle');
    toggle.checked = enabled;
  });
}

function loadFields() {
  const list = document.getElementById('fieldList');
  list.innerHTML = '';

  chrome.storage.local.get(['customFields'], (data) => {
    const customFields = data.customFields || {};
    for (const key in customFields) {
      const li = document.createElement('li');

      const card = document.createElement('div');
      card.className = 'field-card';

      const capitalizedKey = key.replace(/\b\w/g, char => char.toUpperCase());

      const fieldText = document.createElement('div');
      fieldText.innerHTML = `<strong>${capitalizedKey}</strong>: ${customFields[key]}`;

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.className = 'delete-btn';
      deleteBtn.addEventListener('click', () => {
        delete customFields[key];
        chrome.storage.local.set({ customFields }, loadFields);
      });

      card.appendChild(fieldText);
      card.appendChild(deleteBtn);
      li.appendChild(card);
      list.appendChild(li);
    }
  });
}