// Conjuntos de caracteres
const LOWER = "abcdefghijkmnopqrstuvwxyz"; // sin 'l'
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";  // sin 'O'
const NUMS  = "23456789";                  // sin 0 y 1
const SYMS  = "!@#$%^&*()-_=+[]{};:,.?/";

const AMBIG_LOWER = "l";
const AMBIG_UPPER = "IOO"; // I y O
const AMBIG_NUMS  = "01";

const el = (id) => document.getElementById(id);

const passwordEl   = el("password");
const copyBtn      = el("copyBtn");
const lengthInput  = el("length");
const lengthVal    = el("lengthVal");
const lowerCb      = el("lower");
const upperCb      = el("upper");
const numbersCb    = el("numbers");
const symbolsCb    = el("symbols");
const noAmbiguous  = el("noAmbiguous");
const requireEach  = el("requireEach");
const strengthBar  = el("strength");
const hintEl       = el("hint");
const generateBtn  = el("generateBtn");

lengthInput.addEventListener("input", () => (lengthVal.textContent = lengthInput.value));
generateBtn.addEventListener("click", () => {
  passwordEl.value = generatePassword();
  updateStrength(passwordEl.value);
});
copyBtn.addEventListener("click", async () => {
  if (!passwordEl.value) return;
  await navigator.clipboard.writeText(passwordEl.value);
  copyBtn.textContent = "Copiado ✓";
  setTimeout(() => (copyBtn.textContent = "Copiar"), 1200);
});

// Utilidades cripto-seguras
function getRandomInt(max) {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % max;
}
function sample(charset) {
  return charset[getRandomInt(charset.length)];
}

function buildCharset() {
  let charset = "";
  let lower = LOWER, upper = UPPER, nums = NUMS;
  if (!noAmbiguous.checked) {
    lower += AMBIG_LOWER;
    upper += "IOO"; // I y O/O
    nums  += "01";
  }
  if (lowerCb.checked) charset += lower;
  if (upperCb.checked) charset += upper;
  if (numbersCb.checked) charset += nums;
  if (symbolsCb.checked) charset += SYMS;
  return charset;
}

function generatePassword() {
  const len = parseInt(lengthInput.value, 10);
  const sets = [];
  if (lowerCb.checked) sets.push(noAmbiguous.checked ? LOWER : LOWER + AMBIG_LOWER);
  if (upperCb.checked) sets.push(noAmbiguous.checked ? UPPER : UPPER + "IOO");
  if (numbersCb.checked) sets.push(noAmbiguous.checked ? NUMS : NUMS + "01");
  if (symbolsCb.checked) sets.push(SYMS);

  const charset = buildCharset();
  if (!charset) { hintEl.textContent = "Activa al menos un tipo de carácter."; return ""; }

  // Asegurar al menos 1 de cada tipo seleccionado (si se pide)
  const out = [];
  if (requireEach.checked) {
    sets.forEach(set => out.push(sample(set)));
  }
  // Rellenar el resto
  while (out.length < len) out.push(sample(charset));

  // Mezclar (Fisher–Yates)
  for (let i = out.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }

  const pwd = out.slice(0, len).join("");
  hintEl.textContent = "Consejo: usa un gestor de contraseñas.";
  return pwd;
}

function updateStrength(pwd) {
  // Estimación simple: longitud + variedad de conjuntos
  const lengthScore = Math.min(30, (pwd.length - 8) * 2); // a partir de 8
  const pools = [
    /[a-z]/.test(pwd),
    /[A-Z]/.test(pwd),
    /[0-9]/.test(pwd),
    /[^A-Za-z0-9]/.test(pwd),
  ].filter(Boolean).length;
  const poolScore = pools * 15; // max 60
  const bonus = pwd.length >= 20 ? 10 : 0;
  const score = Math.max(0, Math.min(100, lengthScore + poolScore + bonus));

  strengthBar.style.width = score + "%";
  hintEl.textContent =
    score < 35 ? "Débil" : score < 70 ? "Media" : "Fuerte";
}

// Generar por defecto al cargar
passwordEl.value = generatePassword();
updateStrength(passwordEl.value);
