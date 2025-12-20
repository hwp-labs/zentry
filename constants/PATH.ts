export type PathType = keyof typeof PATH;

export const PATH = {
  home: "/",
  // auth
  login: "/login",
  register: "/register",
  CreatePassword: (token: string) => `/create-password/${token}`,
  CreatePasswordOtp: (token: string) => `/create-password-otp/${token}`,
  forgotPassword: "/forgot-password",
  ForgotPasswordOtp: (token: string) => `/forgot-password-otp/${token}`,
  ResetPassword: (token: string) => `/reset-password/${token}`,
  // members
  members: "/members",
  createMember: "/members/create",
  MemberDetails: (id: unknown) => `/members/${id}`,
  EditMember: (id: unknown) => `/members/${id}/edit`,
  MemberSurvey: (id: unknown) => `/members/${id}/survey`,
  // others
  settings: "/settings",
};

export const ADMIN_PATH = {
  home: "/admin",
  // auth
  login: "/admin",
  dashboard: "/admin/dashboard",
};

export const PUBLIC_PATHS: string[] = [];

interface IRedirectPath {
  source: string;
  destination: string;
  permanent: boolean;
}

export const REDIRECT_PATHS: IRedirectPath[] = [
  {
    source: "/admin/login",
    destination: "/admin",
    permanent: false,
  },
];
