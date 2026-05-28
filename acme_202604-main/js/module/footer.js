export function loadFooter() {
  const footerHTML = `
        <footer>
            <hr>
            <p>© 2026 ACME Project. All rights reserved.</p>
        </footer>
    `;
  document.body.insertAdjacentHTML("beforeend", footerHTML);
}
