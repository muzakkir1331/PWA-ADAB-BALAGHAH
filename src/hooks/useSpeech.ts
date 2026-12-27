import { useState, useEffect, useCallback, useRef } from 'react'

export interface SpeechItem {
  id: string
  text: string
  lang: 'ar' | 'ms'
  label?: string
}

export function useSpeech() {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [rate, setRate] = useState<number>(1)
  const [loop, setLoop] = useState<boolean>(false)
  const [sequenceIndex, setSequenceIndex] = useState<number>(-1)
  const sequenceRef = useRef<SpeechItem[]>([])
  const cancelledRef = useRef(false)
  const loopRef = useRef(false)

  useEffect(() => {
    loopRef.current = loop
  }, [loop])

  useEffect(() => {
    if (!isSupported) return
    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices()
      setVoices(available)
    }
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.cancel()
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [isSupported])

  const findVoice = useCallback(
    (lang: 'ar' | 'ms'): SpeechSynthesisVoice | null => {
      if (!voices.length) return null
      if (lang === 'ar') {
        return (
          voices.find((v) => v.lang.toLowerCase() === 'ar-sa') ||
          voices.find((v) => v.lang.toLowerCase().startsWith('ar')) ||
          null
        )
      }
      return (
        voices.find((v) => v.lang.toLowerCase() === 'ms-my') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('ms')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
        null
      )
    },
    [voices]
  )

  const hasArabicVoice = voices.some((v) => v.lang.toLowerCase().startsWith('ar'))

  const stop = useCallback(() => {
    if (!isSupported) return
    cancelledRef.current = true
    sequenceRef.current = []
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
    setActiveId(null)
    setSequenceIndex(-1)
  }, [isSupported])

  const speak = useCallback(
    (text: string, lang: 'ar' | 'ms', id?: string) => {
      if (!isSupported || !text.trim()) return
      cancelledRef.current = false
      sequenceRef.current = []
      setSequenceIndex(-1)
      window.speechSynthesis.cancel()

      const cleanText = text.replace(/[۞*]/g, '، ').replace(/\s+/g, ' ').trim()
      const utterance = new SpeechSynthesisUtterance(cleanText)
      utterance.lang = lang === 'ar' ? 'ar-SA' : 'ms-MY'
      utterance.rate = rate
      const voice = findVoice(lang)
      if (voice) utterance.voice = voice

      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsPaused(false)
        setActiveId(id ?? null)
      }
      utterance.onend = () => {
        setIsSpeaking(false)
        setIsPaused(false)
        setActiveId(null)
      }
      utterance.onerror = () => {
        setIsSpeaking(false)
        setIsPaused(false)
        setActiveId(null)
      }

      window.speechSynthesis.speak(utterance)
    },
    [isSupported, rate, findVoice]
  )

  const playSequenceItem = useCallback(
    (index: number, items: SpeechItem[]) => {
      if (!isSupported || cancelledRef.current || items.length === 0) {
        setIsSpeaking(false)
        setIsPaused(false)
        setActiveId(null)
        setSequenceIndex(-1)
        return
      }
      let targetIdx = index
      if (targetIdx >= items.length) {
        if (loopRef.current) {
          targetIdx = 0
        } else {
          setIsSpeaking(false)
          setIsPaused(false)
          setActiveId(null)
          setSequenceIndex(-1)
          return
        }
      }

      const item = items[targetIdx]
      const cleanText = item.text.replace(/[۞*]/g, '، ').replace(/\s+/g, ' ').trim()
      const utterance = new SpeechSynthesisUtterance(cleanText)
      utterance.lang = item.lang === 'ar' ? 'ar-SA' : 'ms-MY'
      utterance.rate = rate
      const voice = findVoice(item.lang)
      if (voice) utterance.voice = voice

      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsPaused(false)
        setActiveId(item.id)
        setSequenceIndex(targetIdx)
      }
      utterance.onend = () => {
        if (!cancelledRef.current) {
          playSequenceItem(targetIdx + 1, items)
        }
      }
      utterance.onerror = () => {
        if (!cancelledRef.current) {
          playSequenceItem(targetIdx + 1, items)
        }
      }

      window.speechSynthesis.speak(utterance)
    },
    [isSupported, rate, findVoice]
  )

  const speakSequence = useCallback(
    (items: SpeechItem[], startIndex = 0) => {
      if (!isSupported || items.length === 0) return
      cancelledRef.current = false
      window.speechSynthesis.cancel()
      sequenceRef.current = items
      playSequenceItem(startIndex, items)
    },
    [isSupported, playSequenceItem]
  )

  const togglePause = useCallback(() => {
    if (!isSupported || !isSpeaking) return
    if (isPaused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    } else {
      window.speechSynthesis.pause()
      setIsPaused(true)
    }
  }, [isSupported, isSpeaking, isPaused])

  return {
    isSupported,
    hasArabicVoice,
    isSpeaking,
    isPaused,
    activeId,
    rate,
    setRate,
    loop,
    setLoop,
    sequenceIndex,
    speak,
    speakSequence,
    togglePause,
    stop,
  }
}
