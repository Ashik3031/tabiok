// // Shared validators

// export const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// // Phone (addresses only): exactly 10 digits
// export const sanitizePhoneInput = (raw = "") => String(raw).replace(/\D/g, "").slice(0, 10);
// export const isValidPhone10 = (raw = "") => /^\d{10}$/.test(sanitizePhoneInput(raw));

// export const validateProfile = (form) => {
//   const errs = {};
//   if (!form.name?.trim()) errs.name = "Name is required.";
//   if (!form.email?.trim()) errs.email = "Email is required.";
//   else if (!emailRegex.test(form.email)) errs.email = "Enter a valid email address.";
//   return errs;
// };

// export const validateAddress = (addr) => {
//   const errs = {};
//   if (!addr.street?.trim()) errs.street = "Street is required.";
//   if (!addr.city?.trim()) errs.city = "City is required.";
//   if (!addr.state?.trim()) errs.state = "State is required.";
//   if (!addr.zip?.trim()) errs.zip = "ZIP/Postal code is required.";
//   if (!addr.country?.trim()) errs.country = "Country is required.";
//   if (addr.phone) {
//     if (!isValidPhone10(addr.phone)) errs.phone = "Phone must be exactly 10 digits.";
//   }
//   return errs;
// };


// Shared validators
export const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// ---------------- No-special-characters helpers ----------------
// Allow common address punctuation: . , - / # ( ) and spaces
const SAFE_TEXT_REGEX = /^[A-Za-z0-9\s.,\-/#()]+$/;

const isSafeText = (v = "") => {
  const s = String(v ?? "").trim();
  if (!s) return true;
  return SAFE_TEXT_REGEX.test(s);
};

const safeTextMsg = "Only letters, numbers, spaces, and . , - / # ( ) are allowed.";

// ---------------- India Phone ----------------
export const sanitizePhoneInput = (raw = "") => {
  const v = String(raw ?? "");
  let cleaned = v.replace(/[^\d+]/g, "");
  cleaned = cleaned.replace(/(?!^)\+/g, ""); // allow + only at start
  return cleaned;
};

const normalizeIndiaPhone = (raw = "") => String(raw || "").replace(/\D/g, "");

export const isValidIndiaPhone = (raw = "") => {
  const p = normalizeIndiaPhone(raw);
  return /^[6-9]\d{9}$/.test(p) || /^91[6-9]\d{9}$/.test(p);
};

export const toIndiaPhoneE164 = (raw = "") => {
  const p = normalizeIndiaPhone(raw);
  if (/^91[6-9]\d{9}$/.test(p)) return `+${p}`;
  if (/^[6-9]\d{9}$/.test(p)) return `+91${p}`;
  return "";
};

// ---------------- Profile validation ----------------
export const validateProfile = (form) => {
  const errs = {};

  if (!form.name?.trim()) errs.name = "Name is required.";
  else if (!isSafeText(form.name)) errs.name = safeTextMsg;

  if (!form.email?.trim()) errs.email = "Email is required.";
  else if (!emailRegex.test(form.email)) errs.email = "Enter a valid email address.";

  // Optional profile phone (if you have it)
  if (form.phone !== undefined && String(form.phone).trim() !== "") {
    if (!isValidIndiaPhone(form.phone)) errs.phone = "Enter a valid Indian mobile number.";
  }

  return errs;
};

// ---------------- India Address validation ----------------
const ALLOWED_STATES = new Set([
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
]);

export const validateAddress = (addr = {}) => {
  const errs = {};

  // Required India fields
  if (!addr.fullName?.trim()) errs.fullName = "Full name is required.";
  else if (!isSafeText(addr.fullName)) errs.fullName = safeTextMsg;

  if (!addr.phone?.trim()) errs.phone = "Phone is required.";
  else if (!isValidIndiaPhone(addr.phone))
    errs.phone = "Enter a valid 10-digit Indian mobile number (e.g. 9876543210).";

  if (!addr.unitNumber?.trim()) errs.unitNumber = "Flat/House no./Building is required.";
  else if (!isSafeText(addr.unitNumber)) errs.unitNumber = safeTextMsg;

  if (!addr.buildingName?.trim()) errs.buildingName = "Colony/Street/Sector is required.";
  else if (!isSafeText(addr.buildingName)) errs.buildingName = safeTextMsg;

  if (!addr.area?.trim()) errs.area = "Landmark/Locality is required.";
  else if (!isSafeText(addr.area)) errs.area = safeTextMsg;

  if (!addr.city?.trim()) errs.city = "City/District is required.";
  else if (!isSafeText(addr.city)) errs.city = safeTextMsg;

  if (!addr.state?.trim()) errs.state = "State is required.";
  else if (!ALLOWED_STATES.has(addr.state.trim())) errs.state = "Select a valid state.";

  if (!addr.postalCode?.trim()) {
    errs.postalCode = "Pincode is required.";
  } else if (!/^\d{6}$/.test(addr.postalCode.trim())) {
    errs.postalCode = "Pincode must be exactly 6 digits.";
  }

  // Optional fields: validate “no special chars” too (only if filled)
  const optionalSafe = (key) => {
    if (addr[key] !== undefined && String(addr[key]).trim() !== "" && !isSafeText(addr[key])) {
      errs[key] = safeTextMsg;
    }
  };

  optionalSafe("label");
  optionalSafe("street");
  optionalSafe("landmark");
  optionalSafe("poBox");

  // Address type validation (optional)
  if (addr.addressType && !["apartment", "villa", "office"].includes(addr.addressType)) {
    errs.addressType = "Invalid address type.";
  }

  // Optional length limits
  const maxLen = (key, label, n) => {
    const v = String(addr[key] ?? "");
    if (v && v.length > n) errs[key] = `${label} is too long (max ${n} characters).`;
  };

  maxLen("label", "Label", 30);
  maxLen("fullName", "Full name", 60);
  maxLen("unitNumber", "Unit number", 40);
  maxLen("buildingName", "Building name", 80);
  maxLen("street", "Street", 80);
  maxLen("area", "Area", 60);
  maxLen("city", "City/District", 60);
  maxLen("landmark", "Landmark", 80);
  maxLen("poBox", "PO Box", 20);
  maxLen("postalCode", "Pincode", 10);

  return errs;
};
