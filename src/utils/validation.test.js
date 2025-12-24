import { validateEmail, validatePassword } from './validation';

describe('Form Validation Logic', () => {
  test('validates email correctly', () => {
    expect(validateEmail('test@propeller.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
  });

  test('validates password requirements', () => {
    // Valid: 8 chars, Upper, Lower, Num, Special
    expect(validatePassword('Abc1234!')).toBe(true);

    // Invalid: Too short
    expect(validatePassword('Ab1!')).toBe(false);
    
    // Invalid: No special character
    expect(validatePassword('Abc12345')).toBe(false);
    
    // Invalid: No numbers
    expect(validatePassword('Abcdefgh!')).toBe(false);
  });
});