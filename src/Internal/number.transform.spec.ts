import { transformValueNumberPropertyValue } from './number.transform';
import { NumberPropertyValue } from "@notionhq/client/build/src/api-types";

describe('transformValueNumberPropertyValue', () => {
  it('should return the number value from NumberPropertyValue', () => {
    const value: NumberPropertyValue = {
      id: "test-id",
      type: "number",
      number: 42
    };
    expect(transformValueNumberPropertyValue(value)).toBe(42);
  });

  it('should handle zero as a value', () => {
    const value: NumberPropertyValue = {
      id: "test-id",
      type: "number",
      number: 0
    };
    expect(transformValueNumberPropertyValue(value)).toBe(0);
  });

  it('should handle negative numbers', () => {
    const value: NumberPropertyValue = {
      id: "test-id",
      type: "number",
      number: -123.45
    };
    expect(transformValueNumberPropertyValue(value)).toBe(-123.45);
  });
});