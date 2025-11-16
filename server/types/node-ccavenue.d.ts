declare module 'node-ccavenue' {
  export class Configure {
    constructor(config: { merchant_id: string; working_key: string });
    encrypt(data: string): string;
    decrypt(data: string): string;
  }

  export default {
    Configure
  };
}
