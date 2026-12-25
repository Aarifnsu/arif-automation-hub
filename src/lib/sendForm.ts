const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/15f404213a793c0c10041d40364f3c9f";

/** Emails a form submission to the 3AH inbox. Throws if it was not accepted. */
export async function sendForm(fields: Record<string, string>) {
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _template: "table", _captcha: "false", ...fields }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || String(data.success) !== "true") {
    throw new Error(data.message || "Request failed");
  }
}
