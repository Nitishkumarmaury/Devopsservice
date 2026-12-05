/**
 * Readable companion to the httpOnly session cookie. It only decides whether the menu shows "Logout", so public pages
 * can be static. It grants nothing: access is always checked against the signed session cookie on the server.
 */
export const SIGNED_IN_HINT_COOKIE = "devops_signed_in";
