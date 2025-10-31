// Year in footer
document.getElementById('year').textContent = new Date().getFullYear()

// IntersectionObserver for reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' })

document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

// Optional: minor parallax on hero blobs
const blobs = document.querySelectorAll('.bg-blob')
window.addEventListener('mousemove', (e) => {
  const { innerWidth: w, innerHeight: h } = window
  const x = (e.clientX - w/2) / w
  const y = (e.clientY - h/2) / h
  blobs.forEach((b, i) => {
    const strength = (i+1) * 6
    b.style.transform = `translate(${x*strength}px, ${y*strength}px)`
  })
})
