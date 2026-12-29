// Content stays visible if JavaScript, animations or observers are unavailable.
export function useReveal(root: Ref<HTMLElement | undefined>) {
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    if (!root.value || !window.IntersectionObserver) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer?.unobserve(entry.target)
        if (reduced.matches || entry.boundingClientRect.top < 0) continue
        entry.target.animate([
          { opacity: 0, transform: 'translateY(32px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 750, easing: 'cubic-bezier(.19,.8,.2,1)' })
      }
    }, { rootMargin: '0px 0px -4% 0px' })
    root.value.querySelectorAll('[data-reveal]').forEach(el => observer?.observe(el))
  })
  onBeforeUnmount(() => observer?.disconnect())
}
