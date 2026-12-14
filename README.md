# CodePulse — GitHub Live Search Dashboard

Static web dashboard built with vanilla HTML5, CSS3, and JavaScript that queries the public GitHub REST API (`https://api.github.com/users/{username}`) to display user profile cards and repository/follower statistics.

**Live Demo:** https://rishav-raj-genx.github.io/CodePulse-GitHub-Live-Search-Dashboard/

## Implemented Features

- **Debounced Live & Manual Search:** Search on typing (450 ms debounce), pressing `Enter`, or clicking `Search`.
- **Profile Overview:** Displays user avatar, display name and handle, GitHub Node ID, bio, company/location metadata, and direct profile link.
- **Account Metrics:** Shows public repository count, followers, following, and numeric GitHub user ID.
- **Error & Rate-Limit Handling:** Handles `404` missing usernames and `403`/`429` unauthenticated GitHub API rate limits cleanly.

## Technology Stack

- **Frontend:** Vanilla HTML5, CSS3 (responsive CSS Grid/Flexbox), JavaScript (Fetch API)
- **External API:** GitHub Users REST API
- **Icons:** Font Awesome (CDN)
- **Hosting:** GitHub Pages

## Getting Started

Open `index.html` directly or serve the folder locally:

```bash
git clone https://github.com/rishav-raj-genx/CodePulse-GitHub-Live-Search-Dashboard.git
cd CodePulse-GitHub-Live-Search-Dashboard
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Notes & Limitations

- Uses unauthenticated browser requests to `api.github.com`, which GitHub rate-limits (typically 60 requests/hour per IP).
- No automated test suite is included; verified via `node --check Github.js` and live browser testing.

## License

Licensed under the [MIT License](LICENSE).
