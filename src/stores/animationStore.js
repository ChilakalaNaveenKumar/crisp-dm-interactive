import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAnimationStore = defineStore('animation', () => {
  // Existing state
  const currentFocusedBox = ref(null)
  const isReady = ref(true)

  // Focus mode state
  const focusMode = ref(false)
  const focusedElement = ref(null)
  const upwardTreeElements = ref([])
  const popupData = ref(null)
  const popupPosition = ref({ x: 0, y: 0, side: 'right' })

  // Learning mode state
  const currentMode = ref('VIEW') // 'VIEW' or 'LEARN'
  const currentLearningMode = ref(null) // 'GUIDED', 'PRACTICE', 'ASSESSMENT'
  const learningPanelOpen = ref(false)
  const quizState = ref({
    isActive: false,
    currentLevel: 1,
    completedBoxes: [],
    totalBoxes: 21, // Total boxes in methodology
    mistakes: 0,
    startTime: null,
    timeElapsed: 0
  })
  const userProgress = ref({
    totalProgress: 0,
    levels: [
      { id: 1, name: 'Phases', progress: 0, completed: false, unlocked: true },
      { id: 2, name: 'Generic Tasks', progress: 0, completed: false, unlocked: false },
      { id: 3, name: 'Specialized Tasks', progress: 0, completed: false, unlocked: false },
      { id: 4, name: 'Process Instances', progress: 0, completed: false, unlocked: false }
    ]
  })

  // Existing methods
  function setFocusedBox(boxId) {
    currentFocusedBox.value = boxId
  }

  function resetState() {
    currentFocusedBox.value = null
    exitFocusMode()
  }

  // New focus mode methods
  function enterFocusMode(boxId, elementData, upwardTree) {
    focusMode.value = true
    focusedElement.value = boxId
    upwardTreeElements.value = upwardTree
    popupData.value = elementData
    currentFocusedBox.value = boxId
  }

  function exitFocusMode() {
    focusMode.value = false
    focusedElement.value = null
    upwardTreeElements.value = []
    popupData.value = null
  }

  function setPopupPosition(position) {
    popupPosition.value = position
  }

    // Learning mode methods
  function setMode(mode) {
    currentMode.value = mode
    if (mode === 'LEARN') {
      learningPanelOpen.value = true
    } else {
      learningPanelOpen.value = false
      exitLearningMode()
    }
  }

  function startQuiz(learningModeId) {
    currentLearningMode.value = learningModeId
    quizState.value = {
      isActive: true,
      currentLevel: 1,
      completedBoxes: [],
      totalBoxes: 21,
      mistakes: 0,
      startTime: Date.now(),
      timeElapsed: 0
    }
  }

  function exitLearningMode() {
    currentLearningMode.value = null
    quizState.value.isActive = false
    learningPanelOpen.value = false
  }

  function addCompletedBox(boxId) {
    if (!quizState.value.completedBoxes.includes(boxId)) {
      quizState.value.completedBoxes.push(boxId)
    }
  }

  function addMistake() {
    quizState.value.mistakes++
  }

  function updateProgress(level, progress) {
    const levelData = userProgress.value.levels.find(l => l.id === level)
    if (levelData) {
      levelData.progress = progress
      if (progress >= 100) {
        levelData.completed = true
        // Unlock next level
        const nextLevel = userProgress.value.levels.find(l => l.id === level + 1)
        if (nextLevel) {
          nextLevel.unlocked = true
        }
      }
    }

    // Update total progress
    const totalProgress = userProgress.value.levels.reduce((sum, level) => sum + level.progress, 0) / 4
    userProgress.value.totalProgress = totalProgress
  }

  return {
    // Existing
    currentFocusedBox,
    isReady,
    setFocusedBox,
    resetState,

    // Focus mode
    focusMode,
    focusedElement,
    upwardTreeElements,
    popupData,
    popupPosition,
    enterFocusMode,
    exitFocusMode,
    setPopupPosition,

    // Learning mode
    currentMode,
    currentLearningMode,
    learningPanelOpen,
    quizState,
    userProgress,
    setMode,
    startQuiz,
    exitLearningMode,
    addCompletedBox,
    addMistake,
    updateProgress
  }
})
