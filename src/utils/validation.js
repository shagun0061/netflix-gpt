const checkValidation = (email, password, fullName, signinForm) => {

  let errors = {
    email: null,
    password: null,
    name: null
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const fullNameRegex = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]{0,48}[\p{L}\p{M}.]$/u;

  if (!emailRegex.test(email?.trim() || "")) {
    errors.email = "Please enter a valid email address";
  }

  if (!signinForm && !passwordRegex.test(password || "")) {
    errors.password =
      "Password must contain 8 characters, uppercase, lowercase, number and special character";
  }

  if (!signinForm && !fullNameRegex.test(fullName?.trim() || "")) {
    errors.name = "Please enter a valid full name";
  }

  return errors;
};

export default checkValidation;
