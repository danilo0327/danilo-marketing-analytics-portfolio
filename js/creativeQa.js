function validateCreative() {
  const format = document.getElementById("creativeFormat").value;
  const duration = Number(document.getElementById("creativeDuration").value);
  const width = Number(document.getElementById("creativeWidth").value);
  const height = Number(document.getElementById("creativeHeight").value);
  const frameRate = Number(document.getElementById("creativeFrameRate").value);
  const bitrate = Number(document.getElementById("creativeBitrate").value);
  const audioRate = Number(document.getElementById("creativeAudioRate").value);
  const fileSize = Number(document.getElementById("creativeFileSize").value);

  const results = [];

  const allowedFormats = ["MP4", "MOV"];
  const allowedDurations = [10, 15, 20, 30, 45, 60, 75];
  const allowedFrameRates = [23.976, 24, 25, 29.97, 30];

  // Format
  if (allowedFormats.includes(format)) {
    results.push(pass("Format is accepted."));
  } else {
    results.push(fail("Format must be MP4 or MOV."));
  }

  // Duration
  if (allowedDurations.includes(duration)) {
    results.push(pass("Duration is accepted."));
  } else {
    results.push(fail("Duration is not part of the accepted standard durations."));
  }

  // Resolution
  const is1080 = width === 1920 && height === 1080;
  const is720 = width === 1280 && height === 720;

  if (is1080 || is720) {
    results.push(pass("Resolution is accepted."));
  } else {
    results.push(fail("Resolution must be 1920x1080 or 1280x720."));
  }

  // Aspect ratio
  const aspectRatio = width / height;
  if (Math.abs(aspectRatio - 16 / 9) < 0.01) {
    results.push(pass("Aspect ratio is 16:9."));
  } else {
    results.push(fail("Aspect ratio must be 16:9."));
  }

  // Frame rate
  const frameRateValid = allowedFrameRates.some(rate => Math.abs(rate - frameRate) < 0.01);
  if (frameRateValid) {
    results.push(pass("Frame rate is accepted."));
  } else {
    results.push(fail("Frame rate must be 23.976, 24, 25, 29.97, or 30."));
  }

  // Bitrate for H.264 simplified logic
  if (is720 && bitrate > 8) {
    results.push(pass("Video bitrate is valid for 720p H.264."));
  } else if (is1080 && bitrate > 12) {
    results.push(pass("Video bitrate is valid for 1080p H.264."));
  } else {
    results.push(fail("Video bitrate is below the recommended H.264 threshold."));
  }

  // Audio sample rate
  if (audioRate === 48000) {
    results.push(pass("Audio sample rate is 48kHz."));
  } else {
    results.push(fail("Audio sample rate must be 48kHz."));
  }

  // File size
  if (fileSize <= 1) {
    results.push(pass("File size is within the recommended 1GB limit."));
  } else {
    results.push(warning("File size is above 1GB. It may still work, but 1GB or less is recommended."));
  }

  // Safe zone note
  if (is1080) {
    results.push(warning(
      "Safe zone reminder: keep key text and logos inside the recommended inner rectangle. Avoid placing essential visuals in the top-right corner because an ad timer may appear there."
    ));
  }

  document.getElementById("creativeQaResults").innerHTML = `
    <h4>Creative QA Results</h4>
    <ul>${results.map(item => `<li>${item}</li>`).join("")}</ul>
  `;
}

function pass(message) {
  return `<span class="result-pass">PASS:</span> ${message}`;
}

function fail(message) {
  return `<span class="result-fail">FAIL:</span> ${message}`;
}

function warning(message) {
  return `<span class="result-warning">WARNING:</span> ${message}`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("runCreativeQa").addEventListener("click", validateCreative);
});