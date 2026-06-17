const FORM = document.querySelector("#podcast-form");
const URL_INPUT = document.querySelector("#podcast-url");
const STATUS_LINE = document.querySelector("#status-line");
const RESULTS = document.querySelector("#results");
const SHARE_ID = document.querySelector("#share-id");
const AUDIO_URL = document.querySelector("#audio-url");
const OPEN_AUDIO = document.querySelector("#open-audio");
const CURL_COMMAND = document.querySelector("#curl-command");
const COPY_URL = document.querySelector("#copy-url");
const COPY_CURL = document.querySelector("#copy-curl");
const COPY_CURL_INLINE = document.querySelector("#copy-curl-inline");

const EXAMPLE_URL = "https://copilot.microsoft.com/shares/podcasts/mWUcRBf65byF5LrswsdyG";

function parseShareId(value) {
  const trimmed = value.trim();

  if (/^[A-Za-z0-9_-]{8,128}$/.test(trimmed)) {
    return trimmed;
  }

  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  const parts = url.pathname.split("/").filter(Boolean);
  const sharesIndex = parts.findIndex((part) => part.toLowerCase() === "shares");
  const sharingIndex = parts.findIndex((part) => part.toLowerCase() === "sharing");
  const podcastsIndex = parts.findIndex((part) => part.toLowerCase() === "podcasts");

  if (sharesIndex !== -1 && parts[sharesIndex + 1]?.toLowerCase() === "podcasts") {
    return cleanId(parts[sharesIndex + 2]);
  }

  if (sharingIndex !== -1 && parts[sharingIndex + 1]?.toLowerCase() === "podcasts") {
    return cleanId(parts[sharingIndex + 2]);
  }

  if (podcastsIndex !== -1) {
    return cleanId(parts[podcastsIndex + 1]);
  }

  return null;
}

function cleanId(candidate) {
  if (!candidate) {
    return null;
  }

  const decoded = decodeURIComponent(candidate);
  return /^[A-Za-z0-9_-]{8,128}$/.test(decoded) ? decoded : null;
}

function buildAudioUrl(shareId) {
  const encoded = encodeURIComponent(shareId);
  return `https://copilot.microsoft.com/c/api/sharing/podcasts/${encoded}/Files/audio.mp3`;
}

function buildCurlCommand(audioUrl) {
  return `curl.exe -L -o "copilot-podcast-audio.mp3" "${audioUrl}"`;
}

function setStatus(message, type = "") {
  STATUS_LINE.className = `status-line ${type}`.trim();
  STATUS_LINE.textContent = message;
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    setStatus(successMessage, "success");
  } catch {
    setStatus("Copy failed. Select the text and copy it manually.", "error");
  }
}

function renderResult(shareId) {
  const audioUrl = buildAudioUrl(shareId);
  const curlCommand = buildCurlCommand(audioUrl);

  SHARE_ID.textContent = shareId;
  AUDIO_URL.value = audioUrl;
  OPEN_AUDIO.href = audioUrl;
  OPEN_AUDIO.setAttribute("download", "copilot-podcast-audio.mp3");
  CURL_COMMAND.textContent = curlCommand;
  RESULTS.hidden = false;

  setStatus("Audio link generated. Use Open audio or copy the cURL command for a direct download.", "success");
}

FORM.addEventListener("submit", (event) => {
  event.preventDefault();

  const shareId = parseShareId(URL_INPUT.value);
  if (!shareId) {
    RESULTS.hidden = true;
    setStatus("Enter a Copilot podcast share URL like the example below the input.", "error");
    return;
  }

  renderResult(shareId);
});

COPY_URL.addEventListener("click", () => {
  copyText(AUDIO_URL.value, "Audio URL copied.");
});

COPY_CURL.addEventListener("click", () => {
  copyText(CURL_COMMAND.textContent, "cURL command copied.");
});

COPY_CURL_INLINE.addEventListener("click", () => {
  copyText(CURL_COMMAND.textContent, "cURL command copied.");
});

URL_INPUT.addEventListener("input", () => {
  if (!URL_INPUT.value.trim()) {
    RESULTS.hidden = true;
    setStatus("Waiting for a Copilot podcast share URL.");
  }
});

URL_INPUT.value = EXAMPLE_URL;
renderResult(parseShareId(EXAMPLE_URL));
