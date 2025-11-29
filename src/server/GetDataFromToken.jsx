const getUserInfo = (token) => {
  const payload = decodeToken(token);
  if (!payload) return null;

  return {
    userId: payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"],
    userName: payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] || payload["name"],
    exp: new Date(payload.exp * 1000).toLocaleString('ar-EG')
  };
};

// استخدام
console.log(getUserInfo(token));