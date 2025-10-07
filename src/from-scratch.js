// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  let area = width * height // the area of a rectangle is the length of the rectangle times the height of the rectangle.
  return area //returns the area
};

const isEven = (number) => { //Used if/else statements to figure out what numbers are even and odd.
  if (number % 2 === 0) { // if the number is divisible by 2 it is an even number
    return true;
  } else {
    return false; //anything else will be false or return an odd number
  }
};

const convertToFahrenheit = (celsius) => {
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
  let fahrenheit = (celsius * 9 / 5) + 32;
  return fahrenheit
};

// String & Variable Functions
const createGreeting = (name) => {
  let greeting = `Hello, ${name}!`; // greeting is the variable name & I set the string equal to the string where I can insert any name.
  return greeting // returned greeting to display the message
};

const getInitials = (firstName, lastName) => {
  const initials = firstName[0] + lastName[0];
  return initials;
};

const formatPrice = (price) => {
  const formatted = `$${price}.00`;
  return formatted;
  // TODO: Return price formatted as "$[price].00" (e.g., "$5.00")
};


const getLarger = (num1, num2) => {
  if (num1 > num2) {
    return num1
  } else {
    return num2;
  }
};

const isValidAge = (age) => {
  if (age >= 0 && age <= 120) {
    return true;
  } else {
    return false;
  }
};

module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
