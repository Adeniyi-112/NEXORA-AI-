/* NEXORA AI — Auth0 browser authentication. Public client ID only; never put a client secret here. */
const AUTH0_DOMAIN = "C5vlIM6ocONrdmxZCCvvrSekkvnru2qNdev-ao7zmn2sib8rpjqy.us.auth0.com";
const AUTH0_CLIENT_ID = "C5vlIM6ocONrdmxZCCvvrSekkvnru2qN";
const AUTH0_REDIRECT_URI = window.location.origin + "/login.html";
let nexoraAuth0;

async function initNexoraAuth() {
  const status = document.getElementById("authStatus");
  try {
    nexoraAuth0 = await auth0.createAuth0Client({
      domain: AUTH0_DOMAIN,
      clientId: AUTH0_CLIENT_ID,
      authorizationParams: {
        redirect_uri: AUTH0_REDIRECT_URI,
        audience: undefined
      },
      cacheLocation: "memory"
    });

    if (window.location.search.includes("code=") || window.location.search.includes("error=")) {
      await nexoraAuth0.handleRedirectCallback();
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (await nexoraAuth0.isAuthenticated()) {
      const user = await nexoraAuth0.getUser();
      if (status) status.textContent = "Signed in" + (user && user.name ? " as " + user.name : "") + ".";
      const signInPanel = document.getElementById("signInPanel");
      const signedInPanel = document.getElementById("signedInPanel");
      if (signInPanel) signInPanel.hidden = true;
      if (signedInPanel) signedInPanel.hidden = false;
      const name = document.getElementById("signedInName");
      if (name) name.textContent = user && (user.name || user.email) ? (user.name || user.email) : "Your account";
    } else if (status) {
      status.textContent = "Choose a sign-in method to continue.";
    }
  } catch (error) {
    console.error("NEXORA Auth0 setup error:", error);
    if (status) status.textContent = "Authentication setup needs attention. Check the Auth0 application settings.";
  }
}

async function nexoraSocialLogin(connection) {
  if (!nexoraAuth0) await initNexoraAuth();
  if (!nexoraAuth0) return;
  try {
    await nexoraAuth0.loginWithRedirect({
      authorizationParams: { redirect_uri: AUTH0_REDIRECT_URI, connection }
    });
  } catch (error) {
    console.error("NEXORA sign-in error:", error);
    const status = document.getElementById("authStatus");
    if (status) status.textContent = "Could not start sign-in. Check that this social connection is enabled in Auth0.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initNexoraAuth();
  document.querySelectorAll("[data-auth0-connection]").forEach(button => {
    button.addEventListener("click", () => nexoraSocialLogin(button.dataset.auth0Connection));
  });
  const logout = document.getElementById("logoutButton");
  if (logout) logout.addEventListener("click", async () => {
    if (!nexoraAuth0) return;
    await nexoraAuth0.logout({ logoutParams: { returnTo: window.location.origin + "/login.html" } });
  });
});
