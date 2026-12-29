(function () {
  'use strict';

  var form = document.querySelector('#form-dk');
  if (!form) return;

  var button = form.querySelector('button[type="submit"]');
  var status = form.querySelector('[role="status"]');
  var endpoint = '/api/submit-lead';

  function getUtmParams() {
    var params = new URLSearchParams(window.location.search);
    var result = {};
    [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
      'adclid', 'adclida', 'gclid', 'fbclid', 'mgclid'
    ].forEach(function (key) {
      var value = params.get(key);
      if (value) result[key === 'mgclid' ? 'mglnd' : key] = value;
    });
    return result;
  }

  function parentUrl() {
    var url = document.referrer || '';
    try {
      if (window.top && window.top.location) url = window.top.location.href;
    } catch (error) {
      // Cross-origin parent: use the current URL.
    }
    return url || window.location.href;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity() || button.disabled) return;

    var phone = form.elements.phone.value.replace(/[^0-9]/g, '');
    if (phone.indexOf('84') === 0 && phone.length === 11) phone = '0' + phone.slice(2);
    if (!/^0[35789][0-9]{8}$/.test(phone)) {
      status.textContent = 'Số điện thoại chưa đúng — vui lòng nhập số di động gồm 10 chữ số.';
      form.elements.phone.focus();
      return;
    }

    var product = form.elements.product.value;
    var payload = Object.assign({
      formId: 'METRONAS_LEAD',
      hoten: form.elements.name.value.trim(),
      sdt: phone,
      email: '',
      message: '',
      sanpham: product ? 'The Orbis – ' + product : 'The Orbis - Metronas Thủ Thiêm',
      sheet: 'METRONAS',
      source: form.getAttribute('data-source') || 'metronas-thu-thiem-the-orbis',
      url: parentUrl(),
      ip: '',
      userAgent: navigator.userAgent || '',
      timestamp: new Date().toISOString()
    }, getUtmParams());

    var body = JSON.stringify(payload);
    var sent = false;
    if (navigator.sendBeacon) {
      try {
        sent = navigator.sendBeacon(endpoint, new Blob([body], { type: 'application/json' }));
      } catch (error) {
        sent = false;
      }
    }
    if (!sent) {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true
      }).catch(function (error) {
        console.error('[METRONAS] Gửi lead lỗi:', error);
      });
    }

    button.disabled = true;
    status.textContent = 'Cảm ơn anh/chị đã đăng ký. ERA Vietnam sẽ sớm liên hệ hỗ trợ.';
    window.top.location.href = '/thank-you-metronas-thu-thiem-the-orbis/';
  });
})();
