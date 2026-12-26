// Code Café - cookie helper functions (used by reserve.html and thanks.html)

function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = name + "=" + encodeURIComponent(value) + "; expires=" + expires + "; path=/; SameSite=Lax";
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (const cookie of cookies) {
    const parts = cookie.split("=");
    if (parts[0] === name) {
      return decodeURIComponent(parts.slice(1).join("="));
    }
  }
  return null;
}
