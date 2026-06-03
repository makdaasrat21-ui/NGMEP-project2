// menu.js – Handles top‑menu placeholder actions and toast notifications

// Show a toast message (auto‑dismiss after 3 seconds)
function showToast(message) {
  const container = document.getElementById('toastContainer')
  if (!container) return
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  container.appendChild(toast)
  // Remove after animation (3 s)
  setTimeout(() => {
    toast.remove()
  }, 3000)
}

// Generic placeholder for menu actions
function placeholder(actionName) {
  console.log('Menu action:', actionName)
  showToast(`${actionName} – feature not implemented yet`)
  // Prevent default link navigation if called from an <a href="#">
  return false
}

// Export to global scope for inline onclick handlers
window.placeholder = placeholder
window.showToast = showToast
