export function isCorrectKanaAnswer(input: string, expected: string): boolean {
  return input.trim().normalize("NFC") === expected.normalize("NFC");
}
