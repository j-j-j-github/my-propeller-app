import * as EmailValidator from 'email-validator';

export const validateEmail = (email) => {
  return EmailValidator.validate(email);
};

export const validatePassword = (password) => {
  // Requirements: 
  // 8+ chars, 1 Uppercase, 1 Lowercase, 1 Digit, 1 Special Char
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
  return regex.test(password);
};