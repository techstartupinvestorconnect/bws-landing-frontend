export const INVESTOR_FORM_FIELDS = {
  typicalCheckSize: {
    min: 1000,
    placeholder: "e.g. 250000",
  },
  experience: {
    min: 1,
    placeholder: "e.g. 10",
  },
} as const;

export function getIntegerMinMessage(min: number): string {
  return `Minimum is ${min.toLocaleString()}`;
}
