document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname
    .split("/")
    .pop()
    .replace(".html", "");

  const markdownFile = `../markdown/${currentPage}.md`;

  const contentContainer = document.getElementById("content-container");
  const tocContainer = document.getElementById("toc-container");

  marked.setOptions({
    breaks: true,
    gfm: true,
  });

  fetch(markdownFile)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load markdown: ${response.statusText}`);
      }
      return response.text();
    })
    .then((markdown) => {
      const html = marked.parse(markdown);

      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;

      const headings = tempDiv.querySelectorAll("h1, h2, h3, h4, h5, h6");
      const tocItems = [];

      headings.forEach((heading) => {
        const id = heading.textContent
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");

        heading.id = id;
        tocItems.push({
          level: parseInt(heading.tagName.substring(1)),
          text: heading.textContent,
          id: id,
        });
      });

      contentContainer.innerHTML = tempDiv.innerHTML;

      const slidesetContent = document.querySelector(".slideset-content");
      if (slidesetContent) {
        slidesetContent.style.paddingBottom = "20vh";
      }

      const tocLinkMap = new Map();

      if (tocItems.length > 0) {
        const tocList = document.createElement("ul");
        tocList.className = "toc-list";

        tocItems.forEach((item) => {
          const tocItem = document.createElement("li");
          tocItem.className = `toc-item toc-level-${item.level}`;

          const tocLink = document.createElement("a");
          tocLink.href = `#${item.id}`;
          tocLink.textContent = item.text;
          tocLink.className = "toc-link";

          tocLinkMap.set(item.id, tocLink);

          tocItem.appendChild(tocLink);
          tocList.appendChild(tocItem);
        });

        tocContainer.innerHTML = "";
        const tocTitle = document.createElement("h2");
        tocTitle.className = "toc-title";
        tocTitle.textContent = "Table of Contents";
        tocContainer.appendChild(tocTitle);
        tocContainer.appendChild(tocList);

        const backLink = document.createElement("a");
        backLink.href = "../index.html";
        backLink.className = "back-link back-link-sidebar";
        backLink.textContent = "← Back to Index";
        tocContainer.appendChild(backLink);
      } else {
        tocContainer.innerHTML = "";
        const backLink = document.createElement("a");
        backLink.href = "../index.html";
        backLink.className = "back-link back-link-sidebar";
        backLink.textContent = "← Back to Index";
        tocContainer.appendChild(backLink);
      }

      if (tocItems.length > 0) {
        const headings = contentContainer.querySelectorAll(
          "h1, h2, h3, h4, h5, h6"
        );
        const headingElements = Array.from(headings);

        const removeActiveClass = () => {
          tocLinkMap.forEach((link) => {
            link.classList.remove("toc-link-active");
          });
        };

        const setActiveLink = (id) => {
          removeActiveClass();
          const link = tocLinkMap.get(id);
          if (link) {
            link.classList.add("toc-link-active");
          }
        };

        let activeHeadingId = null;
        let isScrolling = false;

        const findActiveHeading = () => {
          const viewportDetectionPoint =
            window.scrollY + window.innerHeight * 0.35;
          let closestHeading = null;
          let closestDistance = Infinity;

          headingElements.forEach((heading) => {
            if (!heading.id) return;

            const rect = heading.getBoundingClientRect();
            const headingTop = window.scrollY + rect.top;

            const distance = Math.abs(headingTop - viewportDetectionPoint);

            if (distance < closestDistance) {
              closestDistance = distance;
              closestHeading = heading;
            }
          });

          return closestHeading;
        };

        const updateActiveHeading = () => {
          const activeHeading = findActiveHeading();
          if (
            activeHeading &&
            activeHeading.id &&
            activeHeading.id !== activeHeadingId
          ) {
            activeHeadingId = activeHeading.id;
            setActiveLink(activeHeading.id);
          }
        };

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href !== "#" && href.startsWith("#")) {
              e.preventDefault();
              const targetId = href.substring(1);
              const target = document.querySelector(href);
              if (target) {
                activeHeadingId = targetId;
                setActiveLink(targetId);

                isScrolling = true;

                const rect = target.getBoundingClientRect();
                const scrollTop =
                  window.scrollY +
                  rect.top -
                  window.innerHeight * 0.35 +
                  rect.height / 2;

                window.scrollTo({
                  top: scrollTop,
                  behavior: "smooth",
                });

                setTimeout(() => {
                  isScrolling = false;
                  updateActiveHeading();
                }, 1000);
              }
            }
          });
        });

        let scrollTimeout;
        const handleScroll = () => {
          if (isScrolling) return;

          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            updateActiveHeading();
          }, 100);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        updateActiveHeading();
      } else {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
          anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href !== "#" && href.startsWith("#")) {
              e.preventDefault();
              const target = document.querySelector(href);
              if (target) {
                target.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }
          });
        });
      }

      const sidebarBackLink = document.querySelector(".back-link-sidebar");
      if (sidebarBackLink) {
        const updateButtonPosition = () => {
          const tocSidebar = document.querySelector(".toc-sidebar");
          if (tocSidebar) {
            const sidebarRect = tocSidebar.getBoundingClientRect();
            sidebarBackLink.style.left = `${sidebarRect.left}px`;
          }
        };

        updateButtonPosition();
        window.addEventListener("resize", updateButtonPosition, {
          passive: true,
        });

        let scrollTimeout;
        const handleBackLinkScroll = () => {
          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => {
            const scrollY = window.scrollY;
            const showThreshold = 400;
            if (scrollY > showThreshold) {
              sidebarBackLink.classList.add("back-link-visible");
            } else {
              sidebarBackLink.classList.remove("back-link-visible");
            }
            updateButtonPosition();
          }, 50);
        };

        window.addEventListener("scroll", handleBackLinkScroll, {
          passive: true,
        });
        handleBackLinkScroll();
      }
    })
    .catch((error) => {
      contentContainer.innerHTML = `<p style="color: #e0002b;">Error loading content: ${error.message}</p>`;
      tocContainer.innerHTML = "";
    });
});
