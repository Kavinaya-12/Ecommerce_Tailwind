const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: 'sandbox',
  client_id: 'ASHPyGZVRC_r16o4f_LqVHh_mq5ZKGpJQDzn0nj_lKafzYw10X1-68v5LKRsIXmvvn_AzOjMct3WNhnh',
  client_secret: 'ENuoCgcwC3nHpH4_LdJwcocRat3Rx36G8kR3PzBAaOZrlWhskF4Jqfkq0EkH4ENThfreHlsmAEP3_kfe',
});

module.exports = paypal;