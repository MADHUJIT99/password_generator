function generatepassword() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let len = document.getElementById("charlen-el").value ||10;
  const pass1el = document.getElementById("password1");
  const pass2el = document.getElementById("password2");
  let pass1 = "";
  let pass2 = "";

  for (let i = 0; i < len; i++) {
    pass1 += chars.charAt(Math.floor(Math.random() * chars.length));
    pass2 += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  pass1el.textContent = pass1;
  pass2el.textContent = pass2;
}
