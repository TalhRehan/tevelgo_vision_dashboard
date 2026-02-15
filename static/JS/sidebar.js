(function () {
  // prevent double-init
  if (window.__tevelgoSidebarInit) return;
  window.__tevelgoSidebarInit = true;

  // tiny helper
  function $all(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  function setup() {
    const sidebar = document.getElementById("mySidebar");
    if (!sidebar) return;

    // Support both a single #sidebarToggle and any [data-sidebar-toggle]
    const toggleBtns = [];
    const byId = document.getElementById("sidebarToggle");
    if (byId) toggleBtns.push(byId);
    $all("[data-sidebar-toggle]").forEach((el) => {
      if (!toggleBtns.includes(el)) toggleBtns.push(el);
    });

    const isOpen = () => sidebar.classList.contains("is-open");
    const open = () => {
      sidebar.classList.add("is-open");
      sidebar.setAttribute("aria-hidden", "false");
      toggleBtns.forEach((btn) => btn.setAttribute("aria-expanded", "true"));
    };
    const close = () => {
      sidebar.classList.remove("is-open");
      sidebar.setAttribute("aria-hidden", "true");
      toggleBtns.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
    };
    const toggle = () => (isOpen() ? close() : open());

    // Toggle via button(s)
    toggleBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggle();
      });
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!isOpen()) return;
      if (sidebar.contains(e.target)) return;
      if (toggleBtns.some((btn) => btn === e.target || btn.contains(e.target)))
        return;
      close();
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) close();
    });

    // (Optional) Close on nav link click (good for mobile)
    sidebar.addEventListener("click", (e) => {
      const link = e.target.closest("a.nav-link");
      // Don't close if the click is on a dropdown header
      if (link && !link.closest(".dropdown-header")) close();
    });

    /* ------------------------------
       DROPDOWNS (supports nesting)
       ------------------------------ */

    const dropdownHeaders = $all(".dropdown-header");

    // Set max-height for smooth transition; supports nested sections
    function setSectionHeight(section) {
      const content = section.querySelector(":scope > .dropdown-content");
      if (!content) return;

      if (section.classList.contains("expanded")) {
        // measure full height, then lock it for transition
        content.style.maxHeight = "none";
        const h = content.scrollHeight;
        content.style.maxHeight = h + "px";
      } else {
        content.style.maxHeight = "0";
      }
    }

    // When a child expands/collapses, resize its ancestor sections too
    function bubbleResizeFrom(section) {
      let parent = section.parentElement?.closest(".dropdown-section");
      while (parent) {
        setSectionHeight(parent);
        parent = parent.parentElement?.closest(".dropdown-section");
      }
    }

    // Toggle on header click
    dropdownHeaders.forEach((header) => {
      header.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const section = header.closest(".dropdown-section");
        section.classList.toggle("expanded");

        setSectionHeight(section);
        bubbleResizeFrom(section);
      });
    });

    // Initialize all sections collapsed to proper 0 height
    $all(".dropdown-section").forEach(setSectionHeight);

    // Recalculate sizes on resize (fonts/width changes)
    window.addEventListener("resize", () => {
      $all(".dropdown-section.expanded").forEach(setSectionHeight);
    });

    // Expose tiny API if you ever need it
    window.TevelgoSidebar = { open, close, toggle, isOpen };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
