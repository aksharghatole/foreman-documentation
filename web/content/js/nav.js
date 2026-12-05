function buildNavigation() {
  const versionRe = new RegExp(`/(nightly|\\d+.\\d+)/`);
  var currentVer = document.location.toString().match(versionRe);
  if (currentVer && currentVer.length > 1) {
    currentVer = currentVer[1];
  } else {
    currentVer = latestVersion;
  }

  const path_components = document.location.pathname.split('/');
  const filename = path_components[path_components.length - 1];
  if (filename.startsWith('index-')) {
    var guides_link = `/release/${currentVer}/${filename}`;
  } else {
    var guides_link = `/release/${currentVer}`;
  }

  return `<nav aria-label="Primary">
  <a href="/">
    <img class="logo" src="/img/helmet.svg" alt="Home">
  </a>
<button type="button" class="btn-hamburger" data-action="nav-toggle" aria-label="Toggle navigation menu" aria-controls="primary-nav-menu" aria-expanded="false">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</button>
<ul id="primary-nav-menu" class="nav-menu">
  <li class="nav-item"><a href="https://theforeman.org/">About Foreman</a></li>
  <li class="nav-item"><a href="https://community.theforeman.org/c/support/10">Support forum</a></li>
  <li class="nav-item"><a href="https://github.com/theforeman/foreman-documentation">Contribute</a></li>
  <li class="nav-item"><a href="${guides_link}">${currentVer} guides</a></li>
  <li class="nav-item dropdown">
    <button type="button" class="dropdown-toggle" data-action="dropdown-toggle" aria-controls="versions-menu" aria-expanded="false">All versions</button>
    <div id="versions-menu" class="dropdown-menu dropdown-menu-left">`
    + navVersions.map(function(version) {
      if (document.location.pathname == "/") {
        var dl = `/release/${version.foreman}`;
      } else {
        var dl = document.location.toString().replace(versionRe, `/${version.foreman}/`);
      }
      return(`<div class="dropdown-div"><a class="dropdown-item" href=${dl}>${version.title}</a></div>`
      )}).join("")
    +`</div>
    </li>
  </ul>
</nav>`;
}

function closeAll() {
  const items = document.querySelectorAll("nav .nav-item");
  items.forEach((item) => {
    item.classList.remove("show");
    const toggle = item.querySelector("[data-action='dropdown-toggle']");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

var addNavbarListeners = () => {
  const nav = document.querySelector("nav");
  nav.querySelectorAll("[data-action='dropdown-toggle']").forEach((dropdownToggle) => {
    dropdownToggle.addEventListener("click", () => {
      const item = dropdownToggle.parentElement;
      const willOpen = !item.classList.contains("show");
      closeAll();
      if (willOpen) {
        item.classList.add("show");
        dropdownToggle.setAttribute("aria-expanded", "true");
      }
    });
  });

  const navToggle = nav.querySelector("[data-action='nav-toggle']");
  navToggle.addEventListener("click", () => {
    const isOpen = !nav.classList.contains("opened");
    nav.classList.toggle("opened", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAll();
      nav.classList.remove("opened");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });
}
