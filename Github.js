const avatarImg = document.querySelector(".imagine");
const searchButton = document.querySelector("#search");
const titleEl = document.querySelector(".title");
const subtitleEl = document.querySelector(".subtitle");
const nodeIdEl = document.querySelector(".idd");
const profileLinkEl = document.querySelector(".git");
const followersEl = document.querySelector(".span");
const followingEl = document.querySelector(".sp");
const userIdEl = document.querySelector(".ip");
const reposEl = document.querySelector(".Repo");
const searchInput = document.querySelector("#glow");
const statusMsgEl = document.querySelector("#status-msg");
const bioEl = document.querySelector("#profile-bio");
const metaEl = document.querySelector("#profile-meta");

let debounceTimer = null;

function setStatus(message, isError = false) {
  statusMsgEl.textContent = message;
  statusMsgEl.classList.toggle("is-error", isError);
}

function resetProfile(message, isError = false) {
  avatarImg.hidden = true;
  avatarImg.removeAttribute("src");
  titleEl.textContent = "Search GitHub";
  subtitleEl.hidden = false;
  nodeIdEl.hidden = true;
  nodeIdEl.textContent = "";
  profileLinkEl.hidden = true;
  profileLinkEl.removeAttribute("href");
  profileLinkEl.textContent = "";
  followersEl.textContent = "Followers: -";
  followingEl.textContent = "Following: -";
  userIdEl.textContent = "ID: -";
  reposEl.textContent = "Repositories: -";
  bioEl.hidden = true;
  bioEl.textContent = "";
  metaEl.hidden = true;
  metaEl.textContent = "";
  setStatus(message, isError);
}

async function fetchGitHubProfile() {
  const username = searchInput.value.trim();
  if (!username) {
    resetProfile("Please enter a GitHub username.");
    return;
  }

  setStatus(`Searching for "${username}"...`);
  searchButton.disabled = true;

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
    if (!response.ok) {
      if (response.status === 404) {
        resetProfile(`User "${username}" was not found on GitHub.`, true);
      } else if (response.status === 403 || response.status === 429) {
        resetProfile("GitHub REST API rate limit reached. Please wait and try again.", true);
      } else {
        resetProfile(`GitHub API error (HTTP ${response.status}).`, true);
      }
      return;
    }

    const data = await response.json();
    avatarImg.src = data.avatar_url;
    avatarImg.alt = `${data.login} avatar`;
    avatarImg.hidden = false;

    titleEl.textContent = data.name ? `${data.name} (@${data.login})` : `@${data.login}`;
    subtitleEl.hidden = true;

    nodeIdEl.textContent = `Node ID: ${data.node_id}`;
    nodeIdEl.hidden = false;

    profileLinkEl.href = data.html_url;
    profileLinkEl.textContent = "View GitHub Profile";
    profileLinkEl.hidden = false;

    followersEl.textContent = `Followers: ${data.followers}`;
    followingEl.textContent = `Following: ${data.following}`;
    userIdEl.textContent = `ID: ${data.id}`;
    reposEl.textContent = `Repositories: ${data.public_repos}`;

    if (data.bio) {
      bioEl.textContent = data.bio;
      bioEl.hidden = false;
    } else {
      bioEl.hidden = true;
    }

    const metaParts = [data.company, data.location].filter(Boolean);
    if (metaParts.length > 0) {
      metaEl.textContent = metaParts.join(" · ");
      metaEl.hidden = false;
    } else {
      metaEl.hidden = true;
    }

    setStatus(`Loaded public profile for @${data.login}.`);
  } catch {
    resetProfile("Network error while contacting GitHub API.", true);
  } finally {
    searchButton.disabled = false;
  }
}

searchButton.addEventListener("click", () => {
  clearTimeout(debounceTimer);
  void fetchGitHubProfile();
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    clearTimeout(debounceTimer);
    void fetchGitHubProfile();
  }
});

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  if (searchInput.value.trim() === "") {
    resetProfile("Ready. Try searching for a GitHub user like torvalds or gaearon.");
    return;
  }
  debounceTimer = setTimeout(() => {
    void fetchGitHubProfile();
  }, 450);
});
