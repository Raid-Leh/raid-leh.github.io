"use strict";

(() => {
  const profile = window.PORTFOLIO_PROFILE;
  if (!profile) return;

  const applyText = (selector, value) => {
    if (typeof value !== "string" || !value.trim()) return;
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value.trim();
    });
  };

  applyText("[data-profile-name]", profile.displayName);
  applyText("[data-profile-introduction]", profile.introduction);
  applyText("[data-profile-about]", profile.about);
  document.title = document.querySelector("[data-profile-name]").textContent;

  const username = typeof profile.githubUsername === "string" ? profile.githubUsername.trim() : "";
  const profileLink = document.querySelector(".profile-link");
  if (/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username) && !username.includes("--")) {
    document.getElementById("github-link").href = `https://github.com/${encodeURIComponent(username)}`;
  } else {
    profileLink.hidden = true;
  }
})();