declare module 'midtrans-client'

declare module 'midtrans-client' {
  type SnapParameter = {
    transaction_details: {
      order_id: string;
      gross_amount: number;
    };
    credit_card?: {
      secure: boolean;
    };
    customer_details?: {
      first_name?: string;
      last_name?: string;
      email?: string;
      phone?: string;
      billing_address?: {
        first_name?: string;
        last_name?: string;
        address?: string;
        city?: string;
        postal_code?: string;
        phone?: string;
      };
      shipping_address?: {
        first_name?: string;
        last_name?: string;
        address?: string;
        city?: string;
        postal_code?: string;
        phone?: string;
      };
    };
  };

  class Snap {
    constructor(config: { isProduction: boolean; serverKey: string; clientKey: string });
    createTransaction(parameter: SnapParameter): Promise<{ token: string; redirect_url?: string }>;
  }

  export { Snap };
}
