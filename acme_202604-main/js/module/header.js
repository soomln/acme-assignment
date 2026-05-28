export function loadHeader() {
  const headerHTML = `
        <header>
            <nav>
                <a href="index.html">Home</a> | 
                <a href="about.html">About</a>
            </nav>
            <hr>
        </header>
    `;
  document.body.insertAdjacentHTML("afterbegin", headerHTML);
}
