export interface IUserCard {
  label: string;
  userId: string;
}

export function buildUserCard(user: Record<string, unknown>): IUserCard {
  const id = String(user.id ?? '');
  const label = formatUserLabel(user);

  return { label, userId: id };
}

const formatUserLabel = (user: Record<string, unknown>): string => {
  const n = typeof user.name === 'string' ? user.name : 'Guest';
  const r = typeof user.role === 'string' ? user.role : 'member';
  return `${n} (${r})`;
};
