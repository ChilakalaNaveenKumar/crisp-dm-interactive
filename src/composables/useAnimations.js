// Simple composable for future animation enhancements
import { gsap } from 'gsap'

export function useAnimations() {
  // Future animation functions will go here
  // For now, keeping it minimal to match original functionality

  const animateBoxHover = (element, isHovering) => {
    if (!element) return

    // Simple hover effect using GSAP
    gsap.to(element, {
      scale: isHovering ? 1.02 : 1,
      duration: 0.2,
      ease: 'power2.out'
    })
  }

  return {
    animateBoxHover
  }
}
