const {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
} = require('./from-scratch');

// Test your functions here!
const calculateArea = (width, height) => {
  let area = width * height // the area of a rectangle is the length of the rectangle times the height of the rectangle.
  return area //returns the area
};
calculateArea(3, 4);

const isEven = (number) => { //Used if/else statements to figure out what numbers are even and odd.
  if (number % 2 === 0) { // if the number is divisible by 2 it is an even number
    return true;
  } else {
    return false; //anything else will be false or return an odd number
  }
};

const convertToFahrenheit = (celsius) => {
  // TODO: Convert celsius to fahrenheit using the formula: (celsius * 9/5) + 32
  let fahrenheit = (celsius * 9 / 5) + 32; // took the formula and set it equal to fahrenheit because that's what I'm calculating
  return fahrenheit // returns what the fahrenheit will be
};

const createGreeting = (name) => {
  let greeting = `Hello, ${name}!`; //set a let to declare greeting which takes in a string where I can put in values
  return greeting // returned the greeting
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

// Function Logic Functions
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