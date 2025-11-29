declare module 'cleave.js' {
  interface CleaveOptions {
    blocks?: number[];
    delimiter?: string;
    delimiters?: string[];
    prefix?: string;
    noImmediatePrefix?: boolean;
    numericOnly?: boolean;
    uppercase?: boolean;
    lowercase?: boolean;
    date?: boolean;
    datePattern?: string[];
    dateMin?: Date;
    dateMax?: Date;
    time?: boolean;
    timePattern?: string[];
    numeral?: boolean;
    numeralDecimalMark?: string;
    numeralIntegerScale?: number;
    numeralDecimalScale?: number;
    numeralThousandsGroupStyle?: string;
    numeralPositiveOnly?: boolean;
    stripLeadingZeroes?: boolean;
    creditCard?: boolean;
    phone?: boolean;
    phoneRegionCode?: string;
    onValueChanged?: (formattedValue: string, rawValue: string) => void;
    onCreditCardTypeChanged?: (type: string) => void;
  }

  class Cleave {
    constructor(element: HTMLInputElement, options?: CleaveOptions);
    getFormattedValue(): string;
    getRawValue(): string;
    setRawValue(value: string): void;
    setPhoneRegionCode(regionCode: string): void;
    destroy(): void;
    isCreditCardValid(): boolean;
  }

  export default Cleave;
}

declare module 'cleave.js/dist/addons/cleave.vue2' {
  import type { App } from 'vue';
  import type { CleaveOptions } from 'cleave.js';

  const CleaveVue2Directive: {
    install: (app: App, options?: CleaveOptions) => void;
  };

  export default CleaveVue2Directive;
}

declare module 'cleave.js/dist/addons/cleave.vue3' {
  import type { App } from 'vue';
  import type { CleaveOptions } from 'cleave.js';

  const CleaveVue3Directive: {
    install: (app: App, options?: CleaveOptions) => void;
  };

  export default CleaveVue3Directive;
}