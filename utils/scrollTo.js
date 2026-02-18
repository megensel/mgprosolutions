/**
 * Smooth scroll to a section using Lenis or fallback to native scroll
 * @param {string} sectionId - The ID of the section to scroll to
 * @param {number} offset - Offset from the top (default: -80 for navbar)
 */
export function scrollToSection(sectionId, offset = -80) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const targetY = element.getBoundingClientRect().top + window.pageYOffset + offset;

  // Use Lenis if available for smooth scrolling
  if (window.lenis) {
    window.lenis.scrollTo(targetY);
  } else {
    // Fallback to instant scroll if Lenis isn't loaded yet
    window.scrollTo({ top: targetY, behavior: 'auto' });
  }
}
