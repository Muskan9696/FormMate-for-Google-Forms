chrome.storage.local.get('extensionEnabled', (data) => {
  if (!data.extensionEnabled) {
    return;
  }
chrome.storage.local.get("customFields", (result) => {
    const fields = result.customFields || {};

    Object.entries(fields).forEach(([fieldName, fieldValue]) => {
      const normalizedField = fieldName.toLowerCase();

      const allInputs = document.querySelectorAll(
        'input[type="text"], input[type="email"], input[type="number"], input[type="tel"], textarea'
      );

      allInputs.forEach(input => {
        let questionText = '';

        if (input.id) {
          const labelEl = document.querySelector(`label[for="${input.id}"]`);
          if (labelEl) questionText = labelEl.innerText.toLowerCase().trim();
        }

        if (!questionText && input.closest('label')) {
          questionText = input.closest('label').innerText.toLowerCase().trim();
        }

        if (!questionText) {
          questionText = input.closest('div[role="listitem"]')?.innerText.split('\n')[0].toLowerCase().trim() || '';
        }

        if (questionText === normalizedField) {
          input.focus();
          input.value = fieldValue;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
    });
  });
});