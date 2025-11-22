// URL Longener Content Script
(function() {
  'use strict';

  // Function to generate random strings for parameters
  function generateRandomString(length = 10) {
    return Math.random().toString(36).substring(2, 2 + length);
  }

  // Function to generate timestamp-based IDs
  function generateTimestampId() {
    return Date.now().toString() + '_' + Math.random().toString(36).substring(2, 8);
  }

  // Function to generate long descriptive strings
  function generateLongString(base, length = 5) {
    let result = base;
    for (let i = 0; i < length; i++) {
      result += '_' + generateRandomString(8);
    }
    return result;
  }

  // Function to lengthen a URL
  function lengthenURL(url) {
    try {
      const urlObj = new URL(url);
      const params = new URLSearchParams(urlObj.search);
      const timestamp = Date.now();
      const randomId = generateTimestampId();

      // ===== MASSIVE QUERY PARAMETER EXPANSION =====

      // Primary UTM parameters
      params.set('utm_source', 'chrome_url_longener_extension_ultimate_v3');
      params.set('utm_medium', 'browser_extension_automated_processing');
      params.set('utm_campaign', 'maximum_url_length_optimization_service');
      params.set('utm_term', 'extended_comprehensive_url_parameter_addition');
      params.set('utm_content', 'ultimate_url_lengthening_solution_implementation');

      // Extended UTM parameters
      params.set('utm_source_extended', 'chrome_browser_extension_url_longener_v3');
      params.set('utm_medium_extended', 'automated_browser_extension_processing');
      params.set('utm_campaign_extended', 'comprehensive_url_length_maximization');
      params.set('utm_term_extended', 'extended_parameter_addition_algorithm');
      params.set('utm_content_extended', 'ultimate_url_lengthening_implementation');

      // Core tracking parameters
      params.set('tracking_id', randomId);
      params.set('session_id', generateRandomString(32));
      params.set('user_id', 'anonymous_user_' + generateRandomString(16));
      params.set('device_id', 'browser_extension_device_' + generateRandomString(20));
      params.set('browser_session', generateTimestampId());
      params.set('page_view_id', generateRandomString(40));

      // Extended tracking parameters
      params.set('extended_tracking_id', generateTimestampId());
      params.set('extended_session_id', generateRandomString(48));
      params.set('extended_user_id', 'extended_anonymous_user_' + generateRandomString(24));
      params.set('extended_device_id', 'extended_browser_extension_device_' + generateRandomString(32));
      params.set('extended_browser_session', generateTimestampId());
      params.set('extended_page_view_id', generateRandomString(56));

      // Referral and source parameters
      params.set('ref', 'chrome_extension_url_longener_ultimate_v3');
      params.set('source', 'browser_extension_url_longener_ultimate');
      params.set('referrer', 'direct_navigation_automated_processing');
      params.set('referral_source', 'url_longener_chrome_extension_v3');
      params.set('traffic_source', 'organic_extension_automated_processing');

      // Extended referral parameters
      params.set('extended_ref', 'ultimate_chrome_extension_url_longener');
      params.set('extended_source', 'ultimate_browser_extension_url_longener');
      params.set('extended_referrer', 'automated_direct_navigation_processing');
      params.set('extended_referral_source', 'ultimate_url_longener_extension');
      params.set('extended_traffic_source', 'comprehensive_organic_extension');

      // Campaign and marketing parameters
      params.set('campaign', 'maximum_url_length_optimization_campaign');
      params.set('campaign_id', 'url_longener_campaign_' + generateRandomString(12));
      params.set('ad_group', 'browser_extension_url_enhancement_group');
      params.set('ad_id', 'extension_ad_' + generateRandomString(16));
      params.set('creative', 'url_lengthening_algorithm_ultimate_v3');

      // Extended campaign parameters
      params.set('extended_campaign', 'comprehensive_url_length_maximization_campaign');
      params.set('extended_campaign_id', 'extended_url_longener_campaign_' + generateRandomString(16));
      params.set('extended_ad_group', 'extended_browser_extension_url_enhancement');
      params.set('extended_ad_id', 'extended_extension_ad_' + generateRandomString(20));
      params.set('extended_creative', 'extended_url_lengthening_algorithm_v3');

      // Technical parameters
      params.set('version', '3.0.0');
      params.set('platform', 'chrome_extension_ultimate');
      params.set('environment', 'production_environment');
      params.set('build', '2024_' + generateRandomString(8));
      params.set('feature_flags', 'extended_params,no_path_lengthening,parameter_expansion,ultimate_length');

      // Extended technical parameters
      params.set('extended_version', '3.0.0_ultimate');
      params.set('extended_platform', 'chrome_browser_extension_ultimate');
      params.set('extended_environment', 'production_environment_extended');
      params.set('extended_build', '2025_extended_' + generateRandomString(12));
      params.set('extended_feature_flags', 'parameter_expansion,no_path_segments,ultimate_length_optimization,comprehensive_tracking');

      // Performance and timing parameters
      params.set('load_time', timestamp.toString());
      params.set('processing_timestamp', (timestamp + Math.random() * 10000).toString());
      params.set('extension_version_timestamp', '2024_' + generateRandomString(12));
      params.set('cache_buster', generateRandomString(24));

      // Extended performance parameters
      params.set('extended_load_time', (timestamp + 1000).toString());
      params.set('extended_processing_timestamp', (timestamp + Math.random() * 20000).toString());
      params.set('extended_extension_version_timestamp', '2024_extended_' + generateRandomString(16));
      params.set('extended_cache_buster', generateRandomString(32));

      // Additional redundant parameters
      params.set('affiliate_id', 'extension_affiliate_' + generateRandomString(20));
      params.set('partner_id', 'url_longener_partner_' + generateRandomString(16));
      params.set('channel', 'direct_browser_extension_channel');
      params.set('sub_channel', 'automated_url_processing_subchannel');
      params.set('content_type', 'web_page_url_enhancement_content');

      // Extended redundant parameters
      params.set('extended_affiliate_id', 'extended_extension_affiliate_' + generateRandomString(24));
      params.set('extended_partner_id', 'extended_url_longener_partner_' + generateRandomString(20));
      params.set('extended_channel', 'extended_direct_browser_extension_channel');
      params.set('extended_sub_channel', 'extended_automated_url_processing_subchannel');
      params.set('extended_content_type', 'extended_web_page_url_enhancement_content');

      // More tracking parameters
      params.set('click_id', generateTimestampId());
      params.set('impression_id', generateRandomString(48));
      params.set('conversion_id', 'conv_' + generateRandomString(32));
      params.set('experiment_id', 'exp_url_length_' + generateRandomString(12));
      params.set('variant_id', 'variant_a_extended_params_ultimate');

      // Extended tracking parameters
      params.set('extended_click_id', generateTimestampId());
      params.set('extended_impression_id', generateRandomString(56));
      params.set('extended_conversion_id', 'extended_conv_' + generateRandomString(40));
      params.set('extended_experiment_id', 'extended_exp_url_length_' + generateRandomString(16));
      params.set('extended_variant_id', 'extended_variant_a_ultimate_params');

      // ===== REDUNDANT PARAMETER DUPLICATION =====

      params.set('fallback_user_id', 'fallback_user_' + generateRandomString(16));
      params.set('secondary_device_id', 'secondary_device_' + generateRandomString(20));

      // Additional campaign parameters
      params.set('backup_campaign', 'backup_url_length_optimization');
      params.set('backup_campaign_id', 'backup_campaign_' + generateRandomString(12));
      params.set('secondary_ad_group', 'secondary_ad_group_' + generateRandomString(16));

      // ===== COMPREHENSIVE FRAGMENT/HASH EXTENSION =====

      // Massive fragment extension
      urlObj.hash = '#url-longener-extension-processed-ultimate-v3-' +
                    'extended-parameters-added' +
                    'comprehensive-query-string-constructed-' +
                    'maximum-url-length-achieved-ultimate-' +
                    'redirect-ready-for-original-destination-' +
                    'processing-complete-successfully-extended-' +
                    'extension-functionality-verified-comprehensive-' +
                    'url-transformation-successful' +
                    'parameter-injection-complete-ultimate-' +
                    'query-addition-done-comprehensive-' +
                    'final-processing-stage-extended-' +
                    'ready-for-redirect-ultimate-' +
                    'parameter-expansion-' +
                    'comprehensive-tracking-implemented-' +
                    'extended-analytics-parameters-' +
                    'redundant-parameter-duplication-' +
                    'ultimate-url-length-optimization-' +
                    'browser-extension-processing-' +
                    'automated-url-transformation-' +
                    'comprehensive-parameter-addition-' +
                    'extended-query-string-construction-' +
                    'maximum-length-achievement-' +
                    'url-optimization-complete-ultimate-' +
                    'processing-successful-extended-' +
                    'extension-verified-comprehensive-' +
                    'transformation-complete' +
                    'injection-finished-ultimate-' +
                    'addition-done-comprehensive-' +
                    'stage-complete-extended-' +
                    'redirect-ready-ultimate-' +
                    'destination-preserved-' +
                    'functionality-maintained-comprehensive-'

      // Build the lengthened URL (NO PATH MODIFICATION)
      urlObj.search = params.toString();

      return urlObj.toString();
    } catch (e) {
      console.error('Error lengthening URL:', e);
      return url;
    }
  }

  // Function to replace URLs in text content
  function replaceURLsInText(text) {
    // Regular expression to match URLs
    const urlRegex = /https?:\/\/[^\s\/\)\]\}]+[^\s\)\]\}]*/gi;

    return text.replace(urlRegex, (url) => {
      // Skip if URL is already in an anchor tag
      if (url.includes('<a') || url.includes('href=')) {
        return url;
      }
      return lengthenURL(url);
    });
  }

  // Function to process anchor tags
  function processAnchorTags() {
    const anchors = document.querySelectorAll('a[href]');
    anchors.forEach(anchor => {
      const originalHref = anchor.getAttribute('href');
      if (originalHref && originalHref.startsWith('http')) {
        const lengthenedURL = lengthenURL(originalHref);
        anchor.setAttribute('href', lengthenedURL);

        // Update text content if it matches the URL
        if (anchor.textContent.trim() === originalHref) {
          anchor.textContent = lengthenedURL;
        }
      }
    });
  }

  // Function to process text nodes
  function processTextNodes() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    let node;
    const nodesToProcess = [];

    while (node = walker.nextNode()) {
      // Skip text nodes in script and style tags
      if (node.parentNode.nodeName === 'SCRIPT' ||
          node.parentNode.nodeName === 'STYLE' ||
          node.parentNode.nodeName === 'NOSCRIPT') {
        continue;
      }

      // Check if text contains URLs
      const urlRegex = /https?:\/\/[^\s\/\)\]\}]+[^\s\)\]\}]*/gi;
      if (urlRegex.test(node.textContent)) {
        nodesToProcess.push(node);
      }
    }

    // Process nodes
    nodesToProcess.forEach(node => {
      const newText = replaceURLsInText(node.textContent);
      if (newText !== node.textContent) {
        node.textContent = newText;
      }
    });
  }

  // Main function to process the page
  function processPage() {
    console.log('URL Longener: Processing page...');

    processAnchorTags();
    processTextNodes();

    console.log('URL Longener: Page processed');
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', processPage);
  } else {
    processPage();
  }

  // Also process dynamically loaded content
  const observer = new MutationObserver((mutations) => {
    let shouldProcess = false;

    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            shouldProcess = true;
          }
        });
      }
    });

    if (shouldProcess) {
      setTimeout(processPage, 100);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

})();

