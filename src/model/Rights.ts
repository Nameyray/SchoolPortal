export enum Role {
  SU = "SU",
  USER = "USER",
  GUEST = "GUEST",
  GUARDIAN = "GUARDIAN",
}

type RightsAuthorization = {
  role: Role | null;
  rights: AllRights[] | null;
  rightsToFullFill?: AllRights[];
};

// type RightsAuth = {
//   role: Role | null;
//   rights: AllRights[] | null;
// };

export enum AllRights {
  VIEW_RIGHT_GROUP_LIST = "VIEW_RIGHT_GROUP_LIST",
}

export const isAuthorized = ({
  role,
  rights,
  rightsToFullFill,
}: RightsAuthorization): boolean => {
  if (role === Role.SU) return true;

  if (!rights || !rightsToFullFill) return false;

  const rightsSet = new Set(rights);
  return rightsToFullFill.some((right) => rightsSet.has(right));
};
