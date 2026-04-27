const classmatesCount = 56;

const countNode = document.getElementById("classmates-count");
const photoToggle = document.querySelector(".photo-toggle");
const photoPanel = document.getElementById("youth-photo");

if (countNode) {
  countNode.textContent = String(classmatesCount);
}

if (photoToggle && photoPanel) {
  photoToggle.addEventListener("click", () => {
    const isHidden = photoPanel.hasAttribute("hidden");

    if (isHidden) {
      photoPanel.removeAttribute("hidden");
      photoToggle.setAttribute("aria-expanded", "true");
      photoToggle.textContent = "收起珍藏照片";
    } else {
      photoPanel.setAttribute("hidden", "");
      photoToggle.setAttribute("aria-expanded", "false");
      photoToggle.textContent = "点击查看珍藏照片";
    }
  });
}
