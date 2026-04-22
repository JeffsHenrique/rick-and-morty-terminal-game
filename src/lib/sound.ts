let audioContextRef: AudioContext | null = null
let audioInitialized = false

export function initAudio() {
  if (audioInitialized) return true
  
  try {
    audioContextRef = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    if (audioContextRef.state === "suspended") {
      audioContextRef.resume().then(() => {
        audioInitialized = true
      }).catch(() => {
        audioInitialized = true
      })
    } else {
      audioInitialized = true
    }
    return true
  } catch {
    return false
  }
}

export function playTypingSound(enabled: boolean) {
  if (!enabled) return
  
  if (!audioContextRef) {
    try {
      audioContextRef = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    } catch {
      return
    }
  }
  
  const ctx = audioContextRef
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {})
    return
  }
  
  try {
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    oscillator.frequency.setValueAtTime(800 + Math.random() * 200, ctx.currentTime)
    oscillator.type = "sine"
    
    gainNode.gain.setValueAtTime(0.02, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
    
    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.05)
  } catch {
    // Ignore audio errors
  }
}

export function closeAudioContext() {
  if (audioContextRef) {
    audioContextRef.close().catch(() => {})
    audioContextRef = null
    audioInitialized = false
  }
}

export function isAudioInitialized() {
  return audioInitialized
}