export interface FormioFieldSchema {
  key: string;
  type: string;
  id?: string;
  input?: boolean;
  inputType?: string;
  inputFormat?: string;
  label: string;
  placeholder?: string;
  tooltip?: string;
  description?: string;
  tableView?: boolean;
  applyMaskOn?: string;
  autocomplete?: string;
  mask?: boolean;
  phoneInput?: boolean;
  truncateMultipleSpaces?: boolean;
  trimSpaces?: boolean;
  validateWhenHidden?: boolean;
  customColumnWidth?: boolean;
  sortAsNumber?: boolean;
  spellcheck?: boolean;
  enableDataValuesValidation?: boolean;
  values?: { label: string; value: string }[];
  validate?: {
    required?: boolean;
    pattern?: string;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
  };
  [key: string]: unknown;
}

export interface SavedCard {
  bankName: string
  cardType: string
  expiryDate: string
  id: string
  maskedPan: string
}

export interface PaymentErrorResponse {
  messageKey?: string;
  messageParameters?: Record<string, string>;
  type?: string;
  title?: string;
  detail?: string;
  instance?: string;
  status?: number;
  errorCode?: string;
}
