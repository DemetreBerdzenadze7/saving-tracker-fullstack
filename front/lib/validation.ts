const isFilled = (message: string) => (value: string) =>
  value.trim() !== "" || message;

const AMOUNT_PATTERN = {
  value: /^\d+(\.\d{1,2})?$/,
  message: "Use a number with up to 2 decimals!",
};

export const nameRules = {
  validate: isFilled("Please enter your name!"),
};

export const emailRules = {
  required: "Please enter your email!",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email!",
  },
};

export const passwordRules = {
  validate: isFilled("Please enter your password!"),
};

export const newPasswordRules = {
  minLength: {
    value: 6,
    message: "Password must be at least 6 characters!",
  },
  validate: isFilled("Please enter a password!"),
};

export const otpCodeRules = {
  required: "Please enter the code from your email!",
  pattern: { value: /^\d{6}$/, message: "Code must be 6 digits!" },
};

export const goalNameRules = {
  validate: isFilled("Please enter a goal name!"),
};

export const targetAmountRules = {
  required: "Please enter a target amount!",
  min: { value: 1, message: "Target amount must be at least 1!" },
  pattern: AMOUNT_PATTERN,
};

export const depositAmountRules = {
  required: "Please enter an amount!",
  min: { value: 0.01, message: "Amount must be greater than 0!" },
  pattern: AMOUNT_PATTERN,
};

const DATE_MESSAGE = "Please enter a valid date!";

export const deadlineRules = {
  min: { value: "2000-01-01", message: DATE_MESSAGE },
  validate: () => {
    const input = document.querySelector<HTMLInputElement>("#deadline");

    return !input?.validity.badInput || DATE_MESSAGE;
  },
};
