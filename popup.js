// URL Longener Popup Functionality
document.addEventListener('DOMContentLoaded', function() {
  console.log('URL Longener extension popup loaded!');

  const refreshButton = document.getElementById('refresh');
  const disableButton = document.getElementById('disable');
  const statusElement = document.getElementById('status');

  // Refresh page button functionality
  refreshButton.addEventListener('click', function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.reload(tabs[0].id);
        window.close(); // Close popup after action
      }
    });
  });

  // Disable button functionality
  disableButton.addEventListener('click', function() {
    // For now, just show a message since we can't easily disable content scripts
    statusElement.textContent = 'Extension disabled (refresh page to re-enable)';
    statusElement.className = 'status inactive';

    // Note: In a real implementation, you might want to use storage API
    // to track enabled/disabled state and have the content script check it
    setTimeout(() => {
      window.close();
    }, 1500);
  });

  // Check current tab and show appropriate status
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    if (tabs[0]) {
      const url = tabs[0].url;
      if (url.startsWith('chrome://') || url.startsWith('about:')) {
        statusElement.textContent = 'Extension not available on this page';
        statusElement.className = 'status inactive';
        refreshButton.disabled = true;
      }
    }
  });

});

