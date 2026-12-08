const labLink = document.getElementById("lab-homepage");

// /seo, /seo/ and /seo/index.html open the same entry page.
function entryPath(url) {
  return url.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, "");
}

const sameEntry = labLink.host === location.host && entryPath(labLink) === entryPath(location);

if (labLink.host && ["https:", "http:"].includes(labLink.protocol) && !sameEntry) {
  window.location.replace(labLink.href);
} else {
  labLink.remove();
  document.getElementById("lab-status").textContent = "새 연구실 홈페이지 주소를 준비하고 있습니다.";
}
