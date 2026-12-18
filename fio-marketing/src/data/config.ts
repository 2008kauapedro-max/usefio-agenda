const appUrl = (
  import.meta.env.VITE_FIO_APP_URL || "https://usefio.vercel.app"
).replace(/\/+$/, "");
export const SITE_URL = (
  import.meta.env.VITE_FIO_SITE_URL || "https://usefio-agenda.vercel.app"
).replace(/\/+$/, "");
export const appLink = (path: string) => `${appUrl}${path}`;
export const links = {
  signup: `${appUrl}/login?audience=owner&mode=signup`,
  login: `${appUrl}/login?audience=owner`,
  instagram: import.meta.env.VITE_FIO_INSTAGRAM_URL || "",
  contact: import.meta.env.VITE_FIO_CONTACT_URL || "",
};
