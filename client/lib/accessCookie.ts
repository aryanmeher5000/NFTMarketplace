import Cookies from "js-cookie";

export default function accessCookie() {
  return Cookies.get("walletAddress");
}
