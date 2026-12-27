// Turns each "name [at] domain" of the email shortcode into a link.
for (const span of document.querySelectorAll(".email")) {
  const address = span.textContent.trim().replace(" [at] ", "@");
  const link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;
  span.replaceChildren(link);
}
