export const saveAuthSession = ({ user, accessToken, refreshToken }) => {
  sessionStorage.setItem("accessToken", accessToken);
  sessionStorage.setItem("refreshToken", refreshToken);
  sessionStorage.setItem("role", user.role);
  sessionStorage.setItem("userId", user.id);
  sessionStorage.setItem("isAuth", "true");
};

export const clearAuthSession = () => {
  sessionStorage.clear();
};

export const getUserRole = () =>
  sessionStorage.getItem("role");

export const isAuthenticated = () =>
  sessionStorage.getItem("isAuth") === "true";
