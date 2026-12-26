interface SignUp {
  name: string;
  phone: string;
  age: number;
}

// One optional text for each property of T
type FormErrors<T> = { [K in keyof T]?: string };

function check(form: SignUp): FormErrors<SignUp> {
  const errors: FormErrors<SignUp> = {};
  if (form.name === "") errors.name = "Please write your name.";
  if (!/^01\d{9}$/.test(form.phone)) errors.phone = "A phone number has 11 digits.";
  if (form.age < 18) errors.age = "You must be at least 18.";
  return errors;
}

console.log(check({ name: "Mim", phone: "0170000", age: 16 }));

// -? turns optional properties into required ones
type Complete<T> = { [K in keyof T]-?: T[K] };
const allErrors: Complete<FormErrors<SignUp>> = { name: "A", phone: "B", age: "C" };
console.log(Object.keys(allErrors).length);

// "as" chooses new names, and "never" leaves a property out
type WithoutAge = { [K in keyof SignUp as K extends "age" ? never : `new_${K}`]: SignUp[K] };
const changes: WithoutAge = { new_name: "Mim Akter", new_phone: "01700000000" };
console.log(changes);

// Try it: write errors.nmae above and read the error
