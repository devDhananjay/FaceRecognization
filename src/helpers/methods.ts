type AEPData = {
  aepNo: string;
  validFrom: Date;
  validTo: Date;
  airports: string;
  terminals: string;
  name: string;
  desig: string;
  org: string;
};

type ValidationResult = {
  aepNo: boolean;
  validFrom: boolean;
  validTo: boolean;
  airports: boolean;
  terminals: boolean;
  name: boolean;
  org: boolean;
  desig: boolean;
  allMatched: boolean;
};

/**
 * Normalize text: lowercase, remove punctuation, collapse spaces
 */
function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[.,:;/\\\n\r\t]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/o/g, "0"); // fix common OCR O/0
}

/**
 * Simple string contains check (normalized)
 */
function contains(text: string, value: string): boolean {
  return normalize(text).includes(normalize(value));
}

/**
 * Validate fields in string without regex
 */
export function validateAEPText(text: string, data: AEPData): ValidationResult {
  // Format dates to dd/mm/yyyy
  const formatDate = (d: Date) => {
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const validFromStr = formatDate(data.validFrom);
  const validToStr = formatDate(data.validTo);

  const result: ValidationResult = {
    aepNo: contains(text, data.aepNo),
    validFrom: contains(text, validFromStr),
    validTo: contains(text, validToStr),
    airports: contains(text, data.airports),
    terminals: contains(text, data.terminals),
    name: contains(text, data.name),
    org: contains(text, data.org),
    desig: contains(text, data.desig),
    allMatched: false,
  };

  result.allMatched =
    result.aepNo &&
    result.validFrom &&
    result.validTo &&
    result.airports &&
    result.terminals &&
    result.name &&
    result.org &&
    result.desig;

  return result;
}
