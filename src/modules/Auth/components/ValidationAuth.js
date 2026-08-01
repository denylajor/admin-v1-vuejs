export const ValidationAuth = (form, errors, errorMessage) => {
  let isValid = true;
  errors.username = "";
  errors.password = "";
  errorMessage.value = "";

  if (!form.username.trim()) {
    errors.username = "Username atau NIP wajib diisi";
    isValid = false;
  }

  if (!form.password) {
    errors.password = "Kata sandi wajib diisi";
    isValid = false;
  } else if (form.password.length < 5) {
    errors.password = "Kata sandi minimal 5 karakter";
    isValid = false;
  }

  return isValid;
};
