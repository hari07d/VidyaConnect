import nodeCCAvenue from 'node-ccavenue';

// Initialize CC Avenue configuration
export const ccav = new nodeCCAvenue.Configure({
  merchant_id: process.env.CCAVENUE_MERCHANT_ID || '',
  working_key: process.env.CCAVENUE_WORKING_KEY || ''
});

// CC Avenue URLs
export const CCAVENUE_CONFIG = {
  // Use test URL if in development, production URL otherwise
  gatewayUrl: process.env.NODE_ENV === 'production'
    ? 'https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction'
    : 'https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction',
  accessCode: process.env.CCAVENUE_ACCESS_CODE || '',
  merchantId: process.env.CCAVENUE_MERCHANT_ID || '',
  currency: 'INR',
  language: 'EN'
};

// Helper function to build CC Avenue order parameters
export function buildCCAvenuOrderParams(params: {
  orderId: string;
  amount: string;
  billingName: string;
  billingEmail: string;
  billingTel: string;
  redirectUrl: string;
  cancelUrl: string;
  merchantParam1?: string;
  merchantParam2?: string;
  merchantParam3?: string;
}) {
  return {
    merchant_id: CCAVENUE_CONFIG.merchantId,
    order_id: params.orderId,
    currency: CCAVENUE_CONFIG.currency,
    amount: params.amount,
    redirect_url: params.redirectUrl,
    cancel_url: params.cancelUrl,
    language: CCAVENUE_CONFIG.language,
    billing_name: params.billingName,
    billing_email: params.billingEmail,
    billing_tel: params.billingTel,
    merchant_param1: params.merchantParam1 || '',
    merchant_param2: params.merchantParam2 || '',
    merchant_param3: params.merchantParam3 || ''
  };
}

// Helper function to convert order params to query string
export function paramsToQueryString(params: Record<string, string>): string {
  return Object.keys(params)
    .map(key => `${key}=${encodeURIComponent(params[key])}`)
    .join('&');
}
