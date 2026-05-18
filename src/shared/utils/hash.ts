import { compareSync, genSaltSync, hashSync } from 'bcrypt';
export const Hash = (value: any) => {
  const salt = genSaltSync();

  return hashSync(value, salt);
};

export const Compare = (currentValue: string, hashedValue: string): boolean => {
  return compareSync(currentValue, hashedValue);
};
