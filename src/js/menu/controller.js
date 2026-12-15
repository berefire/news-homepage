export function createMenuController({
  menu,
  menuContent,
  menuButton,
  firstLink,
}) {
  let isClosing = false;

  function waitForTransitionEnd(element) {
    return Promise.allSettled( element.getAnimations().map(animation => animation.finished) );
  }

  function setExpanded(expanded) {
    menuButton.setAttribute(
      "aria-expanded",
      String(expanded)
    );
  }

  function lockScroll() {
    document.body.classList.add("u-no-scroll");
  }

  function unlockScroll() {
    document.body.classList.remove("u-no-scroll");
  }

  async function openMenu() {
    if (menu.open || isClosing) {
      return;
    }

    menu.showModal();
    
    void menuContent.offsetWidth;

    menu.classList.add("animate");
    setExpanded(true);
    lockScroll();
    await waitForTransitionEnd(menuContent);

    if(menu.open && !isClosing) {
      firstLink.focus();
    }
  }

  async function closeMenu() {
    if (!menu.open || isClosing) return;
  

    isClosing = true;
    setExpanded(false);
    unlockScroll();
    menu.classList.remove("animate");

    await waitForTransitionEnd(menuContent);

    isClosing = false;
    if (menu.open) menu.close();
    menuButton.focus();
  }

  function toggleMenu() {
    menu.open
      ? closeMenu()
      : openMenu();
  }

  return {
    toggleMenu,
    openMenu,
    closeMenu,
  };
}