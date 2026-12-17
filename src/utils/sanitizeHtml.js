import DOMPurify from "dompurify";

// Iframe hanya diizinkan untuk embed video dari editor artikel (Quill).
const ALLOWED_IFRAME =
  /^https:\/\/(www\.youtube(-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\/)/i;

const purifier = DOMPurify(window);

purifier.addHook("uponSanitizeElement", (node, data) => {
  if (
    data.tagName === "iframe" &&
    !ALLOWED_IFRAME.test(node.getAttribute("src") || "")
  ) {
    node.remove();
  }
});

purifier.addHook("afterSanitizeAttributes", (node) => {
  if (node.getAttribute?.("target") === "_blank") {
    node.setAttribute("rel", "noopener noreferrer");
  }
});

const sanitizeHtml = (html) =>
  purifier.sanitize(html || "", {
    ADD_TAGS: ["iframe"],
    ADD_ATTR: ["target", "allowfullscreen", "frameborder"],
    FORBID_TAGS: ["style", "form", "input", "button"],
  });

export default sanitizeHtml;
