(function () {
  'use strict';

  var form = document.querySelector('#form-masteri-ct2');
  if (!form) return;

  var button = form.querySelector('button[type="submit"]');
  var message = document.querySelector('#form-msg');
  var endpoint = '/api/submit-lead';

  function getUtmParams() {
    var params = new URLSearchParams(window.location.search);
    var result = {};
    [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
      'gclid', 'fbclid', 'adclid', 'adclida', 'mgclid'
    ].forEach(function (key) {
      var value = params.get(key);
      if (value) result[key === 'mgclid' ? 'mglnd' : key] = value;
    });
    return result;
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!form.reportValidity() || button.disabled) return;

    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.replace(/[^0-9]/g, '');
    if (phone.indexOf('84') === 0 && phone.length === 11) phone = '0' + phone.slice(2);
    if (!/^0[35789][0-9]{8}$/.test(phone)) {
      message.textContent = 'Số điện thoại chưa đúng — vui lòng nhập số di động gồm 10 chữ số.';
      form.elements.phone.focus();
      return;
    }

    var unit = form.elements.product.value;
    var payload = Object.assign({
      formId: 'MASTERICT2_FORM',
      hoten: name,
      sdt: phone,
      email: '',
      message: '',
      sanpham: unit ? 'Masteri CT2 – ' + unit : 'Masteri CT2',
      sheet: 'MASTERICT2',
      source: form.getAttribute('data-source') || 'masteri-ct2-dang-ky',
      url: window.location.href,
      ip: '',
      userAgent: navigator.userAgent || '',
      timestamp: new Date().toISOString()
    }, getUtmParams());

    button.disabled = true;
    message.textContent = 'Đang gửi thông tin…';

    try {
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      var result = await response.json();
      if (!response.ok || result.success === false || (result.data && result.data.success === false)) {
        throw new Error('Lead submission failed');
      }
      message.textContent = 'Cảm ơn bạn đã đăng ký. ERA Vietnam sẽ sớm liên hệ hỗ trợ.';
      form.reset();
    } catch (error) {
      message.textContent = 'Chưa gửi được thông tin. Vui lòng thử lại hoặc gọi 094.1125.000.';
      button.disabled = false;
    }
  });
})();
