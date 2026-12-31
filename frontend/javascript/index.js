import "$styles/index.css"
import "$styles/syntax-highlighting.css"

// Import all JavaScript & CSS files from src/_components
import components from "$components/**/*.{js,jsx,js.rb,css}"

console.info("Bridgetown is loaded!")

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

document.querySelectorAll("[data-player]").forEach((root) => {
  const audio = root.querySelector("[data-audio]")
  const toggle = root.querySelector("[data-toggle]")
  const seek = root.querySelector("[data-seek]")
  const time = root.querySelector("[data-time]")

  const sync = () => {
    const playing = !audio.paused
    root.querySelector("[data-play]").classList.toggle("hidden", playing)
    root.querySelector("[data-pause]").classList.toggle("hidden", !playing)
    toggle.setAttribute("aria-label", playing ? "Pause" : "Play")
  }

  toggle.addEventListener("click", () => {
    if (audio.paused) {
      document.querySelectorAll("audio").forEach((a) => a !== audio && a.pause())
      audio.play()
    } else audio.pause()
  })

  audio.addEventListener("play", sync)
  audio.addEventListener("pause", sync)
  audio.addEventListener("ended", () => { seek.value = 0; time.textContent = "0:00" })
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return
    seek.value = (audio.currentTime / audio.duration) * 100
    time.textContent = fmt(audio.currentTime)
  })
  seek.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration
  })
})

