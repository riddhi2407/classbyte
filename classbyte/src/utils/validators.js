export const isEmail = (e) => /^\S+@\S+\.\S+$/.test(e);
export const isStrongPassword = (p) => p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p);
