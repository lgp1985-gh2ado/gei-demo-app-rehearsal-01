'use strict';

function quoteShipping(subtotalCents) {
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    throw new RangeError('subtotalCents must be a non-negative safe integer');
  }

  return {
    subtotalCents,
    shippingCents: subtotalCents >= 5000 ? 0 : 599,
  };
}

module.exports = { quoteShipping };

if (require.main === module) {
  console.log(JSON.stringify(quoteShipping(4900), null, 2));
}
