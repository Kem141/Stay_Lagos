window.Auth = {
  getUser() {
    return JSON.parse(localStorage.getItem("stayLagosUser") || "null");
  },

  signIn(name = "Matthew Ekemini") {
    const user = { name, initials: name.trim().slice(0, 2).toUpperCase() };
    localStorage.setItem("stayLagosUser", JSON.stringify(user));
    return user;
  },

  signOut() {
    localStorage.removeItem("stayLagosUser");
  }
};
