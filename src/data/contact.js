const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";

export const CONTACT = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "",
  phone,
  phoneHref: phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : "",
  office: process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() || "",
};
