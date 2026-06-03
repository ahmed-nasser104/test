import bycrypt from "bcrypt";
export const generateHash = async (text) => {
  const hashed = await bycrypt.hash(text, 10);
  return hashed;
};

export const compareHash = async (text, cypherText) => {
  const isValide = await bycrypt.compare(text, cypherText);
  return isValide;
};
