<template>
  <div>
    <!-- Navigation Header -->
    <div class="nav-header">
      <div class="nav-links">
        <button
          :class="['nav-link', { active: currentView === 'breakdown' }]"
          @click="currentView = 'breakdown'"
        >
          Hierarchical Breakdown
        </button>
        <button
          :class="['nav-link', { active: currentView === 'reference' }]"
          @click="currentView = 'reference'"
        >
          Reference Model
        </button>
      </div>
    </div>

    <!-- Color Palette Switcher -->
    <ColorPaletteSwitcher />

    <!-- Hierarchical Breakdown View -->
    <div v-if="currentView === 'breakdown'">
      <!-- Simple Learn Mode Switcher -->
      <div class="learn-mode-switcher">
      <button
        :class="['learn-btn', { active: animationStore.currentMode === 'LEARN' }]"
        @click="toggleLearnMode"
      >
        Learn Mode: {{ animationStore.currentMode === 'LEARN' ? 'YES' : 'NO' }}
      </button>
    </div>

    <!-- Focus Mode Overlay -->
    <div v-if="animationStore.focusMode" class="focus-overlay" @click="handleOverlayClick">
      <!-- Curved Arrow SVG -->
      <svg class="curved-arrow-svg" ref="curvedArrowSvg">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7"
                  refX="10" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3498db" />
          </marker>
        </defs>
        <path ref="curvedArrowPath" class="curved-arrow-path"
              marker-end="url(#arrowhead)" />
      </svg>

      <!-- Educational Popup -->
      <div
        v-if="animationStore.popupData"
        ref="educationalPopup"
        class="educational-popup"
        :class="`popup-${animationStore.popupPosition.side}`"
        @click.stop
      >
        <div class="popup-header" :style="{ borderLeftColor: animationStore.popupData.color }">
          <h3>{{ animationStore.popupData.title }}</h3>
          <span class="popup-subtitle">{{ animationStore.popupData.subtitle }}</span>
        </div>

        <div class="popup-content">
          <p class="popup-description">{{ animationStore.popupData.description }}</p>

          <div class="key-points">
            <h4>Key Activities:</h4>
            <ul>
              <li v-for="point in animationStore.popupData.keyPoints" :key="point">
                {{ point }}
              </li>
            </ul>
          </div>

          <div class="real-world-example">
            <h4>Real Example:</h4>
            <p>{{ animationStore.popupData.realWorldExample }}</p>
          </div>

          <div class="next-steps">
            <h4>Leads To:</h4>
            <p>{{ animationStore.popupData.nextSteps }}</p>
          </div>

          <div class="pro-tip">
            <h4>💡 Pro Tip:</h4>
            <p>{{ animationStore.popupData.tips }}</p>
          </div>
        </div>

        <div class="popup-footer">
          <button @click="exitFocusMode" class="close-popup-btn">
            ✕ Close
          </button>
        </div>
      </div>
    </div>

    <!-- Learning panel removed - using simple toggle instead -->

    <div class="container" :class="{
      'focus-mode-active': animationStore.focusMode
    }" @click="handleContainerClick">
      <!-- Header Section -->
      <div class="header">
      <h1>CRISP-DM Methodology</h1>
      <p>Cross-Industry Standard Process for Data Mining</p>
    </div>

    <!-- Introduction Section -->
    <div class="introduction">
      <h2>Introduction</h2>
      <h3>The CRISP-DM Methodology</h3>
      <h3>1.1 Hierarchical Breakdown</h3>

      <p>The CRISP-DM methodology is described in terms of a <strong>hierarchical process model</strong>, consisting of sets of tasks described at <strong>four levels of abstraction</strong> (from general to specific): phase, generic task, specialized task, and process instance (see figure 1).</p>

      <p>At the top level, the data mining process is organized into a number of phases; each phase consists of several second-level generic tasks. This second level is called generic because it is intended to be general enough to cover all possible data mining situations. The generic tasks are intended to be as <strong>complete and stable</strong> as possible. Complete means covering both the whole process of data mining and all possible data mining applications. Stable means that the model should be valid for yet unforeseen developments like new modeling techniques.</p>

      <!-- Professional Table for 4 Levels -->
      <div class="levels-table-container">
        <table class="levels-table">
          <thead>
            <tr>
              <th>Level</th>
              <th>Name</th>
              <th>Description</th>
              <th>Examples & Characteristics</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="level in levelsTableData" :key="level.level">
              <td class="level-number">{{ level.level }}</td>
              <td class="level-name">{{ level.name }}</td>
              <td class="level-description">{{ level.description }}</td>
              <td class="level-examples">{{ level.examples }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>The third level, the specialized task level, is the place to describe how actions in the generic tasks should be carried out in certain specific situations. For example, at the second level there might be a generic task called "clean data." The third level describes how this task differs in different situations, such as <strong>cleaning numeric values versus cleaning categorical values</strong>, or whether the problem type is clustering or predictive modeling.</p>
    </div>

    <!-- Process Flow Characteristics Section -->
    <div class="content-section">
      <h3>Process Flow Characteristics</h3>
      <p>The description of phases and tasks as discrete steps performed in a specific order represents an <strong>idealized sequence of events</strong>. In practice, many of the tasks can be performed in a different order, and it will often be necessary to repeatedly backtrack to previous tasks and repeat certain actions. Our process model does not attempt to capture all of these possible routes through the data mining process because this would require an overly complex process model.</p>

      <div class="highlight-box">
        <p><strong>Key Point:</strong> The fourth level, the process instance, is a record of the actions, decisions, and results of an actual data mining engagement. A process instance is organized according to the tasks defined at the higher levels, but represents what actually happened in a particular engagement, rather than what happens in general.</p>
      </div>
    </div>

    <!-- Diagram Section -->
    <div class="diagram-wrapper">
      <div class="content">
        <div class="diagram-section" ref="diagram">
          <h3 class="diagram-title">Figure 1: Four Level Breakdown Visualization</h3>

                    <!-- Dynamic Learning Instruction - Only in Learning Mode -->
          <div
            v-if="isLearningMode"
            class="learning-instruction"
          >
            <span class="instruction-icon">🎯</span>
            <p>{{ getCurrentInstruction() }}</p>
          </div>

          <svg class="connections-svg" ref="connectionsSvg">
            <!-- Clean connections will be drawn here -->
          </svg>

          <!-- Levels -->
          <div
            v-for="level in levelsData"
            :key="level.id"
            :class="['level', level.className]"
            :data-level="level.level"
          >
            <div class="level-label">{{ level.name }}</div>
            <div class="level-content">
              <div class="level-description">{{ level.description }}</div>
              <div class="boxes-container">
                <!-- Special layout for specialized-tasks -->
                                  <template v-if="level.specialLayout">
                    <div class="left-group">
                                            <div
                        v-for="box in level.leftBoxes"
                        :key="box.id"
                        class="box"
                        :class="{
                          'focused': animationStore.focusedElement === box.id,
                          'upward-tree': animationStore.upwardTreeElements.includes(box.id),
                          'dimmed': animationStore.focusMode && !animationStore.upwardTreeElements.includes(box.id) && animationStore.focusedElement !== box.id,
                          'learning-unlocked': isLearningMode && isBoxUnlocked(box.id),
                          'learning-locked': isLearningMode && !isBoxUnlocked(box.id),
                          'learning-completed': isLearningMode && isBoxCompleted(box.id)
                        }"
                        :data-id="box.id"
                        @click="handleBoxClick"
                        @mouseenter="handleBoxHover"
                        @mouseleave="handleBoxLeave"
                      >
                                                                        <!-- View Mode: Normal Text -->
                        <span v-show="!isLearningMode">{{ box.text }}</span>

                        <!-- Learning Mode: Completed Answer -->
                        <span v-show="isLearningMode && isBoxCompleted(box.id)">{{ userAnswers[box.id] }}</span>

                        <!-- Learning Mode: Input Field -->
                        <input
                          v-show="isLearningMode && isBoxUnlocked(box.id) && !isBoxCompleted(box.id)"
                          v-model="currentInputs[box.id]"
                          type="text"
                          class="box-input"
                          :placeholder="getPlaceholderForBox(box.id)"
                          @blur="validateAnswer(box.id)"
                          @keydown.enter="validateAnswer(box.id)"
                        />

                        <!-- Learning Mode: Lock Icon with actual text -->
                        <span v-show="isLearningMode && !isBoxUnlocked(box.id)" class="locked-content">
                          <span class="lock-text">{{ box.text || 'LOCKED TEXT' }}</span>
                          <svg class="lock-icon-overlay" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div class="gap"></div>
                    <div class="right-group">
                                            <div
                        v-for="box in level.rightBoxes"
                        :key="box.id"
                        class="box"
                        :class="{
                          'focused': animationStore.focusedElement === box.id,
                          'upward-tree': animationStore.upwardTreeElements.includes(box.id),
                          'dimmed': animationStore.focusMode && !animationStore.upwardTreeElements.includes(box.id) && animationStore.focusedElement !== box.id,
                          'learning-unlocked': isLearningMode && isBoxUnlocked(box.id),
                          'learning-locked': isLearningMode && !isBoxUnlocked(box.id),
                          'learning-completed': isLearningMode && isBoxCompleted(box.id)
                        }"
                        :data-id="box.id"
                        @click="handleBoxClick"
                        @mouseenter="handleBoxHover"
                        @mouseleave="handleBoxLeave"
                      >
                                                                        <!-- View Mode: Normal Text -->
                        <span v-show="!isLearningMode">{{ box.text }}</span>

                        <!-- Learning Mode: Completed Answer -->
                        <span v-show="isLearningMode && isBoxCompleted(box.id)">{{ userAnswers[box.id] }}</span>

                        <!-- Learning Mode: Input Field -->
                        <input
                          v-show="isLearningMode && isBoxUnlocked(box.id) && !isBoxCompleted(box.id)"
                          v-model="currentInputs[box.id]"
                          type="text"
                          class="box-input"
                          :placeholder="getPlaceholderForBox(box.id)"
                          @blur="validateAnswer(box.id)"
                          @keydown.enter="validateAnswer(box.id)"
                        />

                        <!-- Learning Mode: Lock Icon with actual text -->
                        <span v-show="isLearningMode && !isBoxUnlocked(box.id)" class="locked-content">
                          <span class="lock-text">{{ box.text || 'LOCKED TEXT' }}</span>
                          <svg class="lock-icon-overlay" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                  </template>

                                    <!-- Regular boxes layout -->
                  <template v-else>
                    <div
                      v-for="box in level.boxes"
                      :key="box.id"
                      class="box"
                      :class="{
                        'focused': animationStore.focusedElement === box.id,
                        'upward-tree': animationStore.upwardTreeElements.includes(box.id),
                        'dimmed': animationStore.focusMode && !animationStore.upwardTreeElements.includes(box.id) && animationStore.focusedElement !== box.id,
                        'learning-unlocked': isLearningMode && isBoxUnlocked(box.id),
                        'learning-locked': isLearningMode && !isBoxUnlocked(box.id),
                        'learning-completed': isLearningMode && isBoxCompleted(box.id)
                      }"
                      :data-id="box.id"
                      @click="handleBoxClick"
                      @mouseenter="handleBoxHover"
                      @mouseleave="handleBoxLeave"
                    >
                      <!-- Learning Mode: Input or Lock -->
                      <template v-if="isLearningMode">
                        <template v-if="isBoxCompleted(box.id)">
                          {{ userAnswers[box.id] }}
                        </template>
                        <template v-else-if="isBoxUnlocked(box.id)">
                          <span class="unlocked-content">
                            <span class="unlocked-text">{{ box.text || 'UNLOCKED TEXT' }}</span>
                            <input
                              v-model="currentInputs[box.id]"
                              type="text"
                              class="box-input-overlay"
                              :placeholder="getPlaceholderForBox(box.id)"
                              @blur="validateAnswer(box.id)"
                              @keydown.enter="validateAnswer(box.id)"
                            />
                          </span>
                        </template>
                        <template v-else>
                          <span class="locked-content">
                            <span class="lock-text">{{ box.text || 'LOCKED TEXT' }}</span>
                            <svg class="lock-icon-overlay" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                            </svg>
                          </span>
                        </template>
                      </template>
                      <!-- View Mode: Normal Text -->
                      <template v-else>
                        {{ box.text }}
                      </template>
                    </div>
                  </template>
              </div>
            </div>
          </div>

          <div class="figure-caption">
            <strong>Figure 1:</strong> Four level breakdown of the CRISP-DM methodology
          </div>
        </div>

        <div class="mapping-section">
          <div class="mapping-box">CRISP<br>Process Model</div>
          <div class="arrow">↑</div>
          <div class="mapping-box">Mapping</div>
          <div class="arrow">↓</div>
          <div class="mapping-box">CRISP<br>Process</div>
        </div>
      </div>
    </div>

    <!-- Reference Model vs User Guide Section -->
    <div class="content-section">
      <h3>1.2 Reference Model and User Guide</h3>
      <p>Horizontally, the CRISP-DM methodology distinguishes between the <strong>reference model</strong> and the <strong>user guide</strong>. The reference model presents a quick overview of phases, tasks, and their outputs, and describes what to do in a data mining project. The user guide gives more detailed tips and hints for each phase and each task within a phase, and depicts how to carry out a data mining project.</p>
      <p>This document covers both the reference model and the user guide at the generic level.</p>
    </div>
    </div>
    </div>

    <!-- Reference Model View -->
    <div v-if="currentView === 'reference'">
      <ReferenceModel />
    </div>
  </div>
</template>

<script lang="js">
import { levelsData, connections, levelsTableData } from './data/crispData.js'
import { popupContent } from './data/popupContent.js'
import { learningModes, learningBoxes, AnswerValidator } from './data/learningContent.js'
import ColorPaletteSwitcher from './components/ColorPaletteSwitcher.vue'
import ReferenceModel from './components/ReferenceModel.vue'
import { useAnimationStore } from './stores/animationStore.js'
import { gsap } from 'gsap'

export default {
  name: 'App',
  components: {
    ColorPaletteSwitcher,
    ReferenceModel
  },
  setup() {
    const animationStore = useAnimationStore()
    return { animationStore }
  },
  data() {
    return {
      levelsData,
      levelsTableData,
      interactionsEnabled: false,
      learningModes,
      currentView: 'breakdown', // 'breakdown' or 'reference'
      // Learning mode state
      userAnswers: {}, // Only stores correct answers, not attempts
      currentInputs: {}, // Stores current input values (not in DOM when not focused)
      answerFeedback: {},
      showAlternatives: {},
      completedBoxes: new Set(),
      attemptCounts: {},
      connectionRedrawTimer: null
    }
  },
  computed: {
    isLearningMode() {
      return this.animationStore.currentMode === 'LEARN'
    }
  },

  watch: {
    // Re-render connections when user answers change (affects layout and unlocks)
    userAnswers: {
      handler() {
        this.$nextTick(() => {
          this.debouncedDrawConnections()
        })
      },
      deep: true,
      immediate: false
    },

    // Re-render connections when learning mode changes
    isLearningMode() {
      this.$nextTick(() => {
        this.debouncedDrawConnections()
      })
    }
  },
  created() {
    // Create GSAP timeline outside of Vue's reactivity system
    // This prevents Vue from wrapping it in a Proxy which breaks GSAP
    this.pageTimeline = null
  },
  mounted() {
    this.initializePageAnimations()
    window.addEventListener('resize', this.handleResize)
    window.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    if (this.pageTimeline) {
      this.pageTimeline.kill()
    }
    window.removeEventListener('resize', this.handleResize)
    window.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
        initializePageAnimations() {
      // Fallback: Enable interactions after 6 seconds regardless
      setTimeout(() => {
        if (!this.interactionsEnabled) {
          this.interactionsEnabled = true
          // Make sure content is visible
          this.showAllContent()
        }
      }, 6000)

      // Emergency fallback: Show content after 3 seconds if still hidden
      setTimeout(() => {
        const header = document.querySelector('.header')
        if (header && getComputedStyle(header).opacity === '0') {
          this.showAllContent()
        }
      }, 3000)

      // Check if GSAP is available
      if (typeof gsap === 'undefined') {
        this.showAllContent()
        this.interactionsEnabled = true
        return
      }

                  // Wait for DOM to be fully ready
      this.$nextTick(() => {
        setTimeout(() => {
          try {
            // Create master timeline first - outside Vue's reactivity system
            const timeline = gsap.timeline({
              onComplete: () => {
                this.interactionsEnabled = true
              },
              onStart: () => {
              },
              paused: true // Start paused so we can set initial states first
            })

            // Assign to this (not reactive) after creation
            this.pageTimeline = timeline

            // Set initial states - everything invisible
            this.setInitialStates()

            // Small delay to ensure initial states are applied
            setTimeout(() => {
              // Start the sequential reveal animation
              this.animateSequentialReveals()

              // Start the timeline
              this.pageTimeline.play()
            }, 100)

          } catch (error) {
            // Fallback: show all content immediately
            this.showAllContent()
            this.interactionsEnabled = true
          }
        }, 50) // Small delay to ensure DOM is ready
      })
    },

    showAllContent() {
      // Emergency fallback to show all content
      const elements = [
        '.header', '.introduction', '.content-section',
        '.levels-table-container', '.diagram-title', '.level-label',
        '.level-description', '.box', '.connections-svg',
        '.mapping-section', '.figure-caption'
      ]

      elements.forEach(selector => {
        const els = document.querySelectorAll(selector)
        els.forEach(el => {
          el.style.opacity = '1'
          el.style.transform = 'none'
        })
      })

      // Also draw connections
      this.drawConnections()
    },

        setInitialStates() {
      // Only set initial states if we're confident animations will work
      if (typeof gsap === 'undefined') {
        return
      }

      try {

        // Static content sections - set invisible
        gsap.set(['.header', '.introduction'], {
          opacity: 0,
          y: 30
        })

        // Content sections (there are multiple)
        gsap.set('.content-section', {
          opacity: 0,
          y: 30
        })

        // Table slides in from left
        gsap.set('.levels-table-container', {
          opacity: 0,
          x: -50
        })

        // Diagram elements
        gsap.set('.diagram-title', {
          opacity: 0,
          y: 20
        })

        gsap.set('.level-label', {
          opacity: 0,
          scale: 0.9
        })

        gsap.set('.level-description', {
          opacity: 0,
          y: 10
        })

        // All boxes start invisible and scaled down
        gsap.set('.box', {
          opacity: 0,
          scale: 0.8,
          y: 15
        })

        // Connection lines start with stroke-dashoffset for drawing effect
        gsap.set('.connections-svg', {
          opacity: 0
        })

        // Mapping section
        gsap.set('.mapping-section', {
          opacity: 0,
          x: 30
        })

        gsap.set('.figure-caption', {
          opacity: 0,
          y: 10
        })

      } catch (error) {
        this.showAllContent()
      }
    },

        animateSequentialReveals() {

      // Phase A: Static Content (0-2s)
      this.pageTimeline
        .to('.header', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        })
        .to('.introduction', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        }, '-=0.5')
        .to('.levels-table-container', {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
        }, '-=0.4')
        .to('.content-section', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
        }, '-=0.3')

      // Phase B: Diagram Setup (2-3s)
      this.pageTimeline
        .to('.diagram-title', {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        }, '-=0.2')
        .to('.level-label', {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: 'back.out(1.2)',
        }, '-=0.1')
        .to('.level-description', {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power2.out',
        }, '-=0.3')

      // Phase C: Interactive Elements (3-5s)
      this.animateBoxesByLevel()

      // Phase D: Connections and Final Elements
      this.pageTimeline
        .add(() => {
          this.drawAndAnimateConnections()
        }, '-=0.5')
        .to('.mapping-section', {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
        }, '-=0.3')
        .to('.figure-caption', {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        }, '-=0.4')

    },

        animateBoxesByLevel() {

      // Animate boxes level by level with beautiful stagger
      this.levelsData.forEach((level, levelIndex) => {
        let boxes = []

        if (level.specialLayout) {
          // Special handling for specialized tasks
          boxes = [
            ...document.querySelectorAll(`.${level.className} .left-group .box`),
            ...document.querySelectorAll(`.${level.className} .right-group .box`)
          ]
        } else {
          boxes = document.querySelectorAll(`.${level.className} .box`)
        }


        if (boxes.length > 0) {
          this.pageTimeline.to(boxes, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.3)',
          }, `-=${levelIndex === 0 ? 0 : 0.4}`)
        } else {
        }
      })
    },

    drawAndAnimateConnections() {
      // Only run animations if we're in breakdown view
      if (this.currentView !== 'breakdown') return

      // First draw the connections (your existing method)
      this.drawConnections()

      // Check if elements exist before animating
      const connectionsSvg = document.querySelector('.connections-svg')
      if (!connectionsSvg) return

      // Then animate the SVG container and lines
      gsap.to('.connections-svg', {
        opacity: 1,
        duration: 0.5
      })

      // Animate connection lines with drawing effect
      const lines = document.querySelectorAll('.connection-line')
      if (lines.length === 0) return

      lines.forEach(line => {
        const length = line.getTotalLength()
        line.style.strokeDasharray = length
        line.style.strokeDashoffset = length
      })

      gsap.to('.connection-line', {
        strokeDashoffset: 0,
        duration: 1.2,
        stagger: 0.05,
        ease: 'power2.inOut'
      })
    },

    getBoxCenter(element) {
      const rect = element.getBoundingClientRect()
      const diagramRect = this.$refs.diagram.getBoundingClientRect()

      return {
        x: rect.left + rect.width / 2 - diagramRect.left,
        y: rect.top + rect.height / 2 - diagramRect.top
      }
    },

    getBoxBottom(element) {
      const rect = element.getBoundingClientRect()
      const diagramRect = this.$refs.diagram.getBoundingClientRect()

      return {
        x: rect.left + rect.width / 2 - diagramRect.left,
        y: rect.bottom - diagramRect.top
      }
    },

    getBoxTop(element) {
      const rect = element.getBoundingClientRect()
      const diagramRect = this.$refs.diagram.getBoundingClientRect()

      return {
        x: rect.left + rect.width / 2 - diagramRect.left,
        y: rect.top - diagramRect.top
      }
    },

    drawConnections() {
      // Only draw connections if we're in breakdown view
      if (this.currentView !== 'breakdown') return

      const svg = this.$refs.connectionsSvg
      if (!svg) return

      svg.innerHTML = ''

      Object.keys(connections).forEach(sourceId => {
        const sourceElement = document.querySelector(`[data-id="${sourceId}"]`)
        if (!sourceElement || !connections[sourceId]) return

        const sourcePos = this.getBoxBottom(sourceElement)

        connections[sourceId].forEach(targetId => {
          const targetElement = document.querySelector(`[data-id="${targetId}"]`)
          if (!targetElement) return

          const targetPos = this.getBoxTop(targetElement)

          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
          line.setAttribute('x1', sourcePos.x)
          line.setAttribute('y1', sourcePos.y)
          line.setAttribute('x2', targetPos.x)
          line.setAttribute('y2', targetPos.y)
          line.setAttribute('class', 'connection-line')
          line.setAttribute('data-source', sourceId)
          line.setAttribute('data-target', targetId)

          svg.appendChild(line)
        })
      })
    },

    highlightConnections(boxId) {
      // Only allow interactions after animations complete
      if (!this.interactionsEnabled) return

      document.querySelectorAll('.connection-line').forEach(line => {
        line.classList.remove('highlighted')
      })

      document.querySelectorAll(`[data-source="${boxId}"], [data-target="${boxId}"]`).forEach(line => {
        line.classList.add('highlighted')
      })
    },

        handleBoxClick(event) {
      if (!this.interactionsEnabled) return

      // If in focus mode, exit it first
      if (this.animationStore.focusMode) {
        this.exitFocusMode()
        return
      }

      const boxId = event.target.getAttribute('data-id')

      // Enter focus mode instead of just highlighting
      this.enterFocusMode(boxId)
    },

        handleBoxHover(event) {
      // Don't override hover in focus mode
      if (!this.interactionsEnabled || this.animationStore.focusMode) return

      const boxId = event.target.getAttribute('data-id')
      this.highlightConnections(boxId)

      if (typeof gsap !== 'undefined') {
        gsap.to(event.target, {
          scale: 1.02,
          duration: 0.2,
          ease: 'power2.out'
        })
      } else {
        event.target.style.transform = 'scale(1.02)'
      }
    },

    handleBoxLeave(event) {
      if (!this.interactionsEnabled || this.animationStore.focusMode) return

      document.querySelectorAll('.connection-line').forEach(line => {
        line.classList.remove('highlighted')
      })

      if (typeof gsap !== 'undefined') {
        gsap.to(event.target, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        })
      } else {
        event.target.style.transform = 'scale(1)'
      }
    },

    handleResize() {
      if (this.interactionsEnabled) {
        this.debouncedDrawConnections()
      }
    },

    // Debounced connection redraw to avoid too many renders
    debouncedDrawConnections() {
      if (this.connectionRedrawTimer) {
        clearTimeout(this.connectionRedrawTimer)
      }
      this.connectionRedrawTimer = setTimeout(() => {
        this.drawConnections()
      }, 50)
    },

    // NEW FOCUS SYSTEM METHODS
    findUpwardTree(selectedBoxId) {
      const upwardPath = new Set()

      // Find all boxes that lead TO the selected box
      Object.keys(connections).forEach(sourceId => {
        if (connections[sourceId].includes(selectedBoxId)) {
          upwardPath.add(sourceId)
          // Recursively find grandparents
          const grandparents = this.findUpwardTree(sourceId)
          grandparents.forEach(gp => upwardPath.add(gp))
        }
      })

      return Array.from(upwardPath)
    },

            calculatePopupPosition(boxElement) {
      const rect = boxElement.getBoundingClientRect()
      const popup = { width: 380, height: 480 }
      const rightMargin = 10
      const viewportHeight = window.innerHeight
      const viewportWidth = window.innerWidth

      // Always position popup on right side with consistent positioning
      const x = viewportWidth - popup.width - rightMargin
      const y = (viewportHeight - popup.height) / 2 // Vertically centered

      return {
        side: 'right',
        x: x,
        y: Math.max(20, Math.min(y, viewportHeight - popup.height - 20)) // Ensure it doesn't go off screen with 20px margins
      }
    },

                createCurvedArrowPath(fromElement, toPosition) {
      const fromRect = fromElement.getBoundingClientRect()

      // Always connect from the right edge of the box to the left edge of popup
      const fromX = fromRect.right
      const fromY = fromRect.top + fromRect.height / 2
      const toX = toPosition.x - 10 // Connect to left edge of popup with small gap
      const toY = toPosition.y + 60 // Connect to upper portion of popup

      // Create smooth curved path
      const deltaX = toX - fromX
      const deltaY = toY - fromY

      // Create a nice curved path that goes out and then curves to popup
      const controlX1 = fromX + Math.max(50, deltaX * 0.3)
      const controlY1 = fromY
      const controlX2 = toX - Math.max(50, Math.abs(deltaX) * 0.3)
      const controlY2 = toY

      // Use cubic bezier for smoother curve
      return `M ${fromX} ${fromY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${toX} ${toY}`
    },

    enterFocusMode(boxId) {
      if (!this.interactionsEnabled || this.animationStore.focusMode) return


      const boxElement = document.querySelector(`[data-id="${boxId}"]`)
      if (!boxElement) return

      // Get popup content
      const popupData = popupContent[boxId]
      if (!popupData) {
        return
      }

      // Find upward tree
      const upwardTree = this.findUpwardTree(boxId)

      // Calculate popup position
      const popupPosition = this.calculatePopupPosition(boxElement)

      // Update store
      this.animationStore.enterFocusMode(boxId, popupData, upwardTree)
      this.animationStore.setPopupPosition(popupPosition)

      this.$nextTick(() => {
        this.animateFocusMode(boxElement, popupPosition)
      })
    },

    animateFocusMode(boxElement, popupPosition) {
      const focusTimeline = gsap.timeline()

      // Phase 1: Dim non-related elements (NO BLUR - keep things visible)
      focusTimeline
        .to('.box.dimmed', {
          opacity: 0.25,
          scale: 0.98,
          duration: 0.4,
          ease: 'power2.out'
        })
        .to('.connection-line', {
          opacity: 0.2,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.4')

      // Phase 2: Highlight focused box and upward tree (ENHANCED VISIBILITY)
      focusTimeline
        .to('.box.focused', {
          scale: 1.2,
          filter: 'brightness(1.2) contrast(1.2)',
          boxShadow: '0 12px 30px rgba(52, 152, 219, 0.5)',
          duration: 0.5,
          ease: 'back.out(1.3)'
        }, '-=0.2')
        .to('.box.upward-tree', {
          opacity: 1,
          scale: 1.08,
          filter: 'brightness(1.1) contrast(1.1)',
          boxShadow: '0 8px 20px rgba(46, 204, 113, 0.4)',
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out'
        }, '-=0.3')

      // Phase 3: Draw curved arrow and show popup
      focusTimeline
        .add(() => {
          this.drawCurvedArrow(boxElement, popupPosition)
        }, '-=0.1')
        .to('.educational-popup', {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.2)'
        }, '-=0.2')

      // Set popup position immediately to prevent jump
      const popup = this.$refs.educationalPopup
      if (popup) {
        gsap.set(popup, {
          left: popupPosition.x + 'px',
          top: popupPosition.y + 'px',
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0.9,
          visibility: 'visible'
        })
      }
    },

    drawCurvedArrow(fromElement, toPosition) {
      const arrowPath = this.$refs.curvedArrowPath
      if (!arrowPath) return

      const pathData = this.createCurvedArrowPath(fromElement, toPosition)
      arrowPath.setAttribute('d', pathData)

      // Animate arrow drawing
      const pathLength = arrowPath.getTotalLength()
      arrowPath.style.strokeDasharray = pathLength
      arrowPath.style.strokeDashoffset = pathLength

      gsap.to(arrowPath, {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: 'power2.inOut'
      })
    },

    exitFocusMode() {
      if (!this.animationStore.focusMode) return


      const exitTimeline = gsap.timeline({
        onComplete: () => {
          this.animationStore.exitFocusMode()
        }
      })

      // Reverse all focus mode animations
      exitTimeline
        .to('.educational-popup', {
          opacity: 0,
          scale: 0.9,
          y: 20,
          duration: 0.3,
          ease: 'power2.in'
        })
        .to('.curved-arrow-path', {
          strokeDashoffset: this.$refs.curvedArrowPath?.getTotalLength() || 0,
          duration: 0.3,
          ease: 'power2.in'
        }, '-=0.3')
        .to(['.box.focused', '.box.upward-tree'], {
          scale: 1,
          filter: 'none',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.1')
        .to('.box.dimmed', {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.4')
        .to('.connection-line', {
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.4')
    },

    handleKeydown(event) {
      if (!this.interactionsEnabled) return

      if (event.key === 'Escape' && this.animationStore.focusMode) {
        this.exitFocusMode()
      }
    },

    handleContainerClick(event) {
      // Only close focus mode if clicking on container background (not on boxes)
      if (this.animationStore.focusMode && event.target.classList.contains('container')) {
        this.exitFocusMode()
      }
    },

    handleOverlayClick(event) {
      // Close focus mode when clicking anywhere on the overlay, except the popup
      if (event.target.classList.contains('focus-overlay')) {
        this.exitFocusMode()
      }
    },

    // LEARNING MODE METHODS
    startLearningMode(modeId) {
      this.animationStore.startQuiz(modeId)
      this.resetLearningState()
      this.prepareLearningBoxes()
      this.animateToLearningMode()
    },

    resetLearningState() {
      this.userAnswers = {}
      this.answerFeedback = {}
      this.showAlternatives = {}
      this.completedBoxes = new Set()
      this.attemptCounts = {}
    },

    prepareLearningBoxes() {
      // Initialize first level boxes as unlocked
      const firstLevelBoxes = this.getBoxesForLevel(1)
      firstLevelBoxes.forEach(boxId => {
        this.userAnswers[boxId] = ''
        this.answerFeedback[boxId] = null
        this.showAlternatives[boxId] = false
        this.attemptCounts[boxId] = 0
      })
    },

    isBoxUnlocked(boxId) {
      if (!this.isLearningMode) return true

      // Determine level based on box ID prefix
      let boxLevel = 1
      if (boxId.startsWith('task-')) boxLevel = 2
      else if (boxId.startsWith('spec-')) boxLevel = 3
      else if (boxId.startsWith('inst-')) boxLevel = 4

      // Level 1 is always unlocked
      if (boxLevel === 1) return true

      // Level 2 unlocked when all Level 1 boxes are completed
      if (boxLevel === 2) {
        const level1Boxes = ['phase-1', 'phase-2', 'phase-3', 'phase-4']
        return level1Boxes.every(id => this.userAnswers[id])
      }

      // Level 3 unlocked when all Level 2 boxes are completed
      if (boxLevel === 3) {
        const level2Boxes = ['task-1', 'task-2', 'task-3', 'task-4', 'task-5']
        return level2Boxes.every(id => this.userAnswers[id])
      }

      // Level 4 unlocked when all Level 3 boxes are completed
      if (boxLevel === 4) {
        const level3Boxes = ['spec-1', 'spec-2', 'spec-3', 'spec-4', 'spec-5', 'spec-6']
        return level3Boxes.every(id => this.userAnswers[id])
      }

      return false
    },

    isBoxCompleted(boxId) {
      return this.completedBoxes.has(boxId)
    },

    getBoxClasses(boxId) {
      const classes = ['box']

      if (this.isLearningMode) {
        if (this.isBoxCompleted(boxId)) {
          classes.push('completed')
        } else if (this.isBoxUnlocked(boxId)) {
          classes.push('unlocked')
        } else {
          classes.push('locked')
        }

        if (this.answerFeedback[boxId]) {
          classes.push(`feedback-${this.answerFeedback[boxId].type.toLowerCase()}`)
        }
      } else {
        // View mode classes (existing)
        if (this.animationStore.focusedElement === boxId) {
          classes.push('focused')
        }
        if (this.animationStore.upwardTreeElements.includes(boxId)) {
          classes.push('upward-tree')
        }
        if (this.animationStore.focusMode &&
            !this.animationStore.upwardTreeElements.includes(boxId) &&
            this.animationStore.focusedElement !== boxId) {
          classes.push('dimmed')
        }
      }

      return classes
    },

    getBoxLabel(boxId) {
      const boxData = learningBoxes[boxId]
      return boxData ? boxData.position : `Box ${boxId}`
    },

    getInputPlaceholder(boxId) {
      const boxData = learningBoxes[boxId]
      if (!boxData) return "Enter your answer..."

      const mode = this.animationStore.currentLearningMode
      if (mode === 'GUIDED' && this.attemptCounts[boxId] > 0) {
        return `Hint: ${boxData.hints[0]}`
      }

      return `What goes in ${boxData.position}?`
    },

    exitLearning() {
      this.animationStore.exitLearningMode()
      this.resetLearningState()
      this.animateToViewMode()
    },

    validateAnswer(boxId) {
      const userAnswer = this.currentInputs[boxId]
      if (!userAnswer || userAnswer.trim().length < 2) {
        return
      }

      const boxData = learningBoxes[boxId]
      if (!boxData) return

      const validation = AnswerValidator.validateAnswer(userAnswer, boxData)

      // If answer is good enough, mark as completed and highlight tree below
      if (validation.score >= 0.7) {
        // Store the correct answer
        this.userAnswers[boxId] = userAnswer
        this.completedBoxes.add(boxId)
        this.animationStore.addCompletedBox(boxId)

        // Clear the input
        this.currentInputs[boxId] = ''

        // Highlight the tree below this box
        this.highlightTreeBelow(boxId)

        // Check if level is complete
        this.checkLevelCompletion()


        // Re-render connections after state change
        this.$nextTick(() => {
          this.debouncedDrawConnections()
        })
      } else {
      }
    },

    highlightTreeBelow(boxId) {
      // In learning mode, just highlight connections without complex animations
      if (this.isLearningMode) {
        const childBoxes = this.findChildBoxes(boxId)

        // Simple connection highlighting
        childBoxes.forEach(childId => {
          const connection = document.querySelector(`[data-source="${boxId}"][data-target="${childId}"]`)
          if (connection) {
            try {
              gsap.to(connection, {
                stroke: '#27ae60',
                strokeWidth: 3,
                opacity: 1,
                duration: 0.5
              })
            } catch (error) {
            }
          }
        })
        return
      }

      // Original view mode logic
      const childBoxes = this.findChildBoxes(boxId)
      childBoxes.forEach(childId => {
        const connection = document.querySelector(`[data-source="${boxId}"][data-target="${childId}"]`)
        if (connection) {
          gsap.to(connection, {
            stroke: '#27ae60',
            strokeWidth: 3,
            opacity: 1,
            duration: 0.5
          })
        }
      })
    },

    findChildBoxes(boxId) {
      // Simple mapping of parent to children based on the CRISP-DM structure
      const childMapping = {
        'phase-1': ['task-1'], // Business Understanding -> Determine Objectives
        'phase-2': ['task-2', 'task-3'], // Data Preparation -> Collect Data, Clean Data
        'phase-3': ['task-4'], // Modeling -> Build Model
        'phase-4': ['task-5'], // Deployment -> Evaluate Results
        'task-3': ['spec-1', 'spec-2', 'spec-3'], // Clean Data -> Handle Missing, Remove Outliers, Feature Selection
        'task-4': ['spec-4', 'spec-5'], // Build Model -> Classification, Clustering
        'task-5': ['spec-6'], // Evaluate Results -> Validation
        'spec-4': ['inst-1', 'inst-3', 'inst-4', 'inst-5'], // Classification -> Fraud Detection, Sales Forecast, Churn Prediction, Risk Assessment
        'spec-5': ['inst-2'], // Clustering -> Customer Segmentation
        'spec-4': ['inst-6'] // Build Model -> Price Optimization (could be from multiple parents)
      }

      return childMapping[boxId] || []
    },

    submitAnswer(boxId) {
      const feedback = this.answerFeedback[boxId]
      if (!feedback || feedback.score < 0.8) {
        this.handleIncorrectAnswer(boxId)
        return
      }

      this.handleCorrectAnswer(boxId, feedback)
    },

    handleCorrectAnswer(boxId, validation) {

      // Mark as completed
      this.completedBoxes.add(boxId)
      this.animationStore.addCompletedBox(boxId)

      // Success animation
      const boxElement = document.querySelector(`[data-id="${boxId}"]`)
      if (boxElement) {
        this.animateSuccess(boxElement, validation.type)
      }

      // Show alternatives after a delay
      setTimeout(() => {
        this.showAlternatives[boxId] = true
      }, 2000)

      // Check level completion
      this.checkLevelCompletion()

      // Progressive tree expansion - reveal connections
      this.revealConnections(boxId)
    },

    handleIncorrectAnswer(boxId) {

      this.attemptCounts[boxId] = (this.attemptCounts[boxId] || 0) + 1
      this.animationStore.addMistake()

      // Mistake animation
      const boxElement = document.querySelector(`[data-id="${boxId}"]`)
      if (boxElement) {
        this.animateMistake(boxElement)
      }

      // Update feedback with better hint in guided mode
      if (this.animationStore.currentLearningMode === 'GUIDED') {
        this.provideProgressiveHint(boxId)
      }
    },

    provideProgressiveHint(boxId) {
      const boxData = learningBoxes[boxId]
      if (!boxData || !boxData.hints) return

      const attempts = this.attemptCounts[boxId] || 0
      const hintLevel = Math.min(attempts, boxData.hints.length - 1)

      this.answerFeedback[boxId] = {
        score: 0,
        feedback: `Try again! Hint: ${boxData.hints[hintLevel]}`,
        type: "HINT"
      }
    },

    animateSuccess(element, validationType) {
      const colors = {
        PERFECT: '#27ae60',
        EXCELLENT: '#2ecc71',
        CLOSE: '#f39c12'
      }

      const color = colors[validationType] || '#27ae60'

      gsap.timeline()
        .to(element, {
          scale: 1.1,
          backgroundColor: color,
          color: 'white',
          borderColor: color,
          duration: 0.4,
          ease: 'back.out(1.3)'
        })
        .add(() => {
          this.showSuccessParticles(element)
        })
        .to(element, {
          scale: 1.05,
          backgroundColor: 'rgba(39, 174, 96, 0.1)',
          color: '#2c3e50',
          duration: 0.3
        })
    },

    animateMistake(element) {
      gsap.timeline()
        .to(element, {
          x: -8,
          duration: 0.1,
          yoyo: true,
          repeat: 5,
          ease: 'power2.inOut'
        })
        .to(element, {
          borderColor: '#e74c3c',
          duration: 0.2,
          yoyo: true,
          repeat: 3
        }, '-=0.6')
        .set(element, { x: 0 })
    },

    showSuccessParticles(element) {
      // Create celebratory particle effect
      const rect = element.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div')
        particle.className = 'success-particle'
        particle.innerHTML = ['✨', '⭐', '💫', '🎉'][Math.floor(Math.random() * 4)]
        particle.style.cssText = `
          position: fixed;
          left: ${centerX}px;
          top: ${centerY}px;
          z-index: 9999;
          pointer-events: none;
          font-size: 20px;
        `

        document.body.appendChild(particle)

        gsap.to(particle, {
          x: Math.random() * 200 - 100,
          y: -Math.random() * 100 - 50,
          opacity: 0,
          scale: 0,
          duration: 1.5,
          ease: 'power2.out',
          onComplete: () => particle.remove()
        })
      }
    },

    checkLevelCompletion() {
      const currentLevel = this.animationStore.quizState.currentLevel
      const levelBoxes = this.getBoxesForLevel(currentLevel)
      const completedInLevel = levelBoxes.filter(id => this.completedBoxes.has(id))

      // If all boxes in current level completed, unlock next level
      if (completedInLevel.length === levelBoxes.length) {
        this.unlockLevel(currentLevel + 1)
      }
    },

    unlockLevel(level) {
      if (level > 4) {
        // All levels completed!
        this.celebrateMethodologyCompletion()
        return
      }


      // Update quiz state
      this.animationStore.quizState.currentLevel = level
      this.animationStore.updateProgress(level - 1, 100)

      // Prepare new level boxes
      const newLevelBoxes = this.getBoxesForLevel(level)
      newLevelBoxes.forEach(boxId => {
        this.userAnswers[boxId] = ''
        this.answerFeedback[boxId] = null
        this.attemptCounts[boxId] = 0
      })

      // Animate level unlock
      this.animateLevelUnlock(level)
      this.highlightUnlockedBoxes()
    },

    animateLevelUnlock(level) {
      const levelNames = {
        2: "Generic Tasks",
        3: "Specialized Tasks",
        4: "Process Instances"
      }

      // Show level unlock notification
      const notification = document.createElement('div')
      notification.className = 'level-unlock-notification'
      notification.innerHTML = `
        <div class="unlock-icon">🔓</div>
        <div class="unlock-text">
          <strong>${levelNames[level]} Unlocked!</strong>
          <p>Time to dive deeper into the methodology</p>
        </div>
      `

      document.body.appendChild(notification)

      gsap.timeline()
        .fromTo(notification,
          { opacity: 0, y: 50, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.3)' }
        )
        .to(notification, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          delay: 3,
          onComplete: () => notification.remove()
        })
    },

    celebrateMethodologyCompletion() {

      // Epic confetti animation
      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div')
        confetti.innerHTML = ['🎉', '🎊', '⭐', '✨', '🏆'][Math.floor(Math.random() * 5)]
        confetti.style.cssText = `
          position: fixed;
          left: ${Math.random() * 100}vw;
          top: -10px;
          z-index: 10000;
          pointer-events: none;
          font-size: ${20 + Math.random() * 20}px;
        `

        document.body.appendChild(confetti)

        gsap.to(confetti, {
          y: '110vh',
          x: Math.random() * 400 - 200,
          rotation: Math.random() * 360,
          duration: Math.random() * 3 + 2,
          ease: 'power2.out',
          onComplete: () => confetti.remove()
        })
      }

      // Show mastery modal
      this.showMasteryModal()
    },

    showMasteryModal() {
      const modal = document.createElement('div')
      modal.className = 'mastery-modal'
      modal.innerHTML = `
        <div class="mastery-content">
          <div class="mastery-header">
            <div class="mastery-trophy">🏆</div>
            <h2>CRISP-DM Master!</h2>
            <p>You've successfully built the complete methodology!</p>
          </div>
          <div class="mastery-actions">
            <button class="mastery-btn primary" onclick="this.parentElement.parentElement.parentElement.remove()">
              🎉 Celebrate
            </button>
          </div>
        </div>
      `

      document.body.appendChild(modal)

      gsap.fromTo(modal,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.3)' }
      )
    },

    getFeedbackIcon(type) {
      const icons = {
        PERFECT: '🎉',
        EXCELLENT: '✨',
        CLOSE: '👍',
        PARTIAL: '🤔',
        INCORRECT: '❌',
        HINT: '💡'
      }
      return icons[type] || '💭'
    },

    getAlternativeAnswers(boxId) {
      const boxData = learningBoxes[boxId]
      return boxData ? boxData.alternatives.slice(0, 3) : []
    },

    getInputState(boxId) {
      const feedback = this.answerFeedback[boxId]
      if (!feedback) return 'neutral'
      return feedback.type.toLowerCase()
    },

    handleBoxInteraction(event) {
      if (this.isLearningMode) {
        // In learning mode, focus the input
        const input = event.target.querySelector('.answer-input')
        if (input && !input.disabled) {
          input.focus()
        }
      } else {
        // View mode - existing focus system
        this.handleBoxClick(event)
      }
    },

    getCurrentModeData() {
      return this.learningModes[this.animationStore.currentLearningMode] || {}
    },

        getCurrentInstructions() {
      const instructions = {
        GUIDED: "Type your answers in the text fields. Hints will guide you to the correct answers.",
        PRACTICE: "Test your knowledge! Enter what you think belongs in each box.",
        ASSESSMENT: "Complete mastery test - fill in all boxes from memory for certification."
      }
      return instructions[this.animationStore.currentLearningMode] || "Enter your answers to build the methodology."
    },

        getCurrentLevelName() {
      const levelNames = {
        1: "Phases",
        2: "Generic Tasks",
        3: "Specialized Tasks",
        4: "Process Instances"
      }
      return levelNames[this.animationStore.quizState.currentLevel] || "Unknown Level"
    },

    getBoxesForLevel(level) {
      const levelMapping = {
        1: ['phase-1', 'phase-2', 'phase-3', 'phase-4'],
        2: ['task-1', 'task-2', 'task-3', 'task-4', 'task-5'],
        3: ['spec-1', 'spec-2', 'spec-3', 'spec-4', 'spec-5', 'spec-6'],
        4: ['inst-1', 'inst-2', 'inst-3', 'inst-4', 'inst-5', 'inst-6']
      }
      return levelMapping[level] || []
    },

    toggleLearnMode() {
      if (this.animationStore.currentMode === 'LEARN') {
        // Exit learning mode
        this.animationStore.setMode('VIEW')
      } else {
        // Enter learning mode
        this.animationStore.setMode('LEARN')
      }
      // Re-render connections after mode change
      this.$nextTick(() => {
        this.debouncedDrawConnections()
      })
    },

    getCurrentLearningInstruction() {
      const currentLevel = this.animationStore.quizState.currentLevel
      const completedCount = this.animationStore.quizState.completedBoxes.length
      const currentLevelBoxes = this.getBoxesForLevel(currentLevel)
      const completedInLevel = currentLevelBoxes.filter(id => this.animationStore.quizState.completedBoxes.includes(id)).length

      // Instructions based on current level and progress
      const instructions = {
        1: {
          start: "Step 1: Enter what you think are the 4 main phases of any data mining project",
          progress: `Great! You've identified ${completedInLevel}/4 phases. Keep going!`,
          complete: "Excellent! You've completed all phases. Moving to Generic Tasks..."
        },
        2: {
          start: "Step 2: Now enter the generic tasks that happen within each phase",
          progress: `Good progress! You've identified ${completedInLevel}/5 generic tasks. Continue!`,
          complete: "Perfect! All generic tasks identified. Moving to Specialized Tasks..."
        },
        3: {
          start: "Step 3: Enter the specialized techniques used in specific situations",
          progress: `You're doing well! ${completedInLevel}/6 specialized tasks completed.`,
          complete: "Amazing! All specialized tasks done. Final step - Process Instances..."
        },
        4: {
          start: "Step 4: Finally, enter real-world examples where these methods are applied",
          progress: `Almost there! ${completedInLevel}/6 process instances identified.`,
          complete: "🎉 Congratulations! You've mastered the complete CRISP-DM methodology!"
        }
      }

      const levelInstructions = instructions[currentLevel]
      if (!levelInstructions) return "Continue learning the CRISP-DM methodology"

      if (completedInLevel === 0) {
        return levelInstructions.start
      } else if (completedInLevel === currentLevelBoxes.length) {
        return levelInstructions.complete
      } else {
        return levelInstructions.progress
      }
    },

    getProgressPercentage() {
      const completed = this.animationStore.quizState.completedBoxes.length
      const total = this.getBoxesForCurrentLevel().length
      return total > 0 ? Math.round((completed / total) * 100) : 0
    },

    // Create consistent placeholder based on text length
    getPlaceholderForBox(boxId) {
      // Find the box text length
      let boxText = ''

      // Search through all levels to find the box
      for (const level of this.levelsData) {
        if (level.boxes) {
          const box = level.boxes.find(b => b.id === boxId)
          if (box) {
            boxText = box.text
            break
          }
        }
        if (level.leftBoxes) {
          const box = level.leftBoxes.find(b => b.id === boxId)
          if (box) {
            boxText = box.text
            break
          }
        }
        if (level.rightBoxes) {
          const box = level.rightBoxes.find(b => b.id === boxId)
          if (box) {
            boxText = box.text
            break
          }
        }
      }

      // Create underline placeholder matching text length
      if (!boxText) {
        return '_'.repeat(12) // Fallback width
      }
      return '_'.repeat(Math.max(boxText.length, 8)) // Minimum 8 characters
    },

    getCurrentInstruction() {
      // Count completed boxes per level
      const level1Completed = ['phase-1', 'phase-2', 'phase-3', 'phase-4'].filter(id => this.userAnswers[id]).length
      const level2Completed = ['task-1', 'task-2', 'task-3', 'task-4', 'task-5'].filter(id => this.userAnswers[id]).length
      const level3Completed = ['spec-1', 'spec-2', 'spec-3', 'spec-4', 'spec-5', 'spec-6'].filter(id => this.userAnswers[id]).length
      const level4Completed = ['inst-1', 'inst-2', 'inst-3', 'inst-4', 'inst-5', 'inst-6'].filter(id => this.userAnswers[id]).length

      // Dynamic instructions based on progress
      if (level1Completed === 0) {
        return "🚀 Start with Level 1: Enter the 4 main phases of CRISP-DM (Business Understanding, Data Preparation, Modeling, Deployment)"
      } else if (level1Completed < 4) {
        return `📝 Level 1 Progress: ${level1Completed}/4 phases completed. Keep entering the main CRISP-DM phases!`
      } else if (level2Completed === 0) {
        return "🎉 Level 1 Complete! 🔓 Level 2 Unlocked: Now enter the 5 generic tasks (Determine Objectives, Collect Data, Clean Data, Build Model, Evaluate Results)"
      } else if (level2Completed < 5) {
        return `⚡ Level 2 Progress: ${level2Completed}/5 generic tasks completed. Enter the main activities for each phase!`
      } else if (level3Completed === 0) {
        return "🏆 Level 2 Complete! 🔓 Level 3 Unlocked: Enter the 6 specialized tasks (specific techniques and methods)"
      } else if (level3Completed < 6) {
        return `🔥 Level 3 Progress: ${level3Completed}/6 specialized tasks completed. Enter specific data mining techniques!`
      } else if (level4Completed === 0) {
        return "🌟 Level 3 Complete! 🔓 Final Level 4 Unlocked: Enter the 6 real-world process instances (actual project examples)"
      } else if (level4Completed < 6) {
        return `🎯 Final Level Progress: ${level4Completed}/6 process instances completed. Enter real-world project examples!`
      } else {
        return "🎊 Congratulations! All levels completed! You've mastered the CRISP-DM methodology!"
      }
    },

    getBoxesForCurrentLevel() {
      const level = this.animationStore.quizState.currentLevel
      const levelMapping = {
        1: ['phase-1', 'phase-2', 'phase-3', 'phase-4'],
        2: ['task-1', 'task-2', 'task-3', 'task-4', 'task-5'],
        3: ['spec-1', 'spec-2', 'spec-3', 'spec-4', 'spec-5', 'spec-6'],
        4: ['inst-1', 'inst-2', 'inst-3', 'inst-4', 'inst-5', 'inst-6']
      }
      return levelMapping[level] || []
    },

    animateToLearningMode() {
      // Fade out connections temporarily
      gsap.to('.connection-line', {
        opacity: 0.1,
        duration: 0.5
      })

      // Highlight unlocked boxes
      this.highlightUnlockedBoxes()
    },

    animateToViewMode() {
      // Restore all connections
      gsap.to('.connection-line', {
        opacity: 1,
        duration: 0.5
      })

      // Remove highlights
      gsap.to('.box', {
        borderColor: 'transparent',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        duration: 0.3
      })
    },

    highlightUnlockedBoxes() {
      const unlockedBoxes = this.getBoxesForCurrentLevel()
      unlockedBoxes.forEach(boxId => {
        const element = document.querySelector(`[data-id="${boxId}"]`)
        if (element) {
          gsap.to(element, {
            borderColor: '#3498db',
            boxShadow: '0 4px 15px rgba(52, 152, 219, 0.3)',
            duration: 0.4
          })
        }
      })
    }
  }
}
</script>

<style>
@import './assets/crisp-dm-styles.css';

/* Focus Mode Styles */
.focus-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1400;
  pointer-events: auto;
  background: rgba(0, 0, 0, 0.02);
}

.focus-overlay .curved-arrow-svg {
  pointer-events: none;
}

.focus-overlay .educational-popup {
  pointer-events: auto;
}

.container.focus-mode-active {
  position: relative;
  pointer-events: none;
}

.container.focus-mode-active .box {
  pointer-events: auto;
}

/* Box States */
.box.focused {
  z-index: 999;
  position: relative;
  border: 3px solid #3498db !important;
  background: rgba(52, 152, 219, 0.05) !important;
}

.box.upward-tree {
  z-index: 998;
  position: relative;
  border: 3px solid #27ae60 !important;
  background: rgba(46, 204, 113, 0.08) !important;
  opacity: 1 !important;
}

.box.dimmed {
  transition: all 0.4s ease;
}

/* Curved Arrow */
.curved-arrow-svg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1001;
  pointer-events: none;
}

.curved-arrow-path {
  fill: none;
  stroke: #3498db;
  stroke-width: 2;
  opacity: 0.8;
}

/* Educational Popup */
.educational-popup {
  position: fixed;
  width: 380px;
  background: var(--container-bg);
  border-radius: 16px;
  box-shadow:
    0 8px 25px rgba(0,0,0,0.15),
    0 0 0 1px rgba(255,255,255,0.05);
  z-index: 1500;
  font-family: 'Segoe UI', sans-serif;
  border: 2px solid rgba(52, 152, 219, 0.2);
  max-height: 80vh;
  overflow-y: auto;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.popup-header {
  padding: 20px;
  border-bottom: 1px solid rgba(52, 152, 219, 0.2);
  border-left: 4px solid #3498db;
  background: rgba(52, 152, 219, 0.05);
  border-radius: 14px 14px 0 0;
  backdrop-filter: blur(5px);
}

.popup-header h3 {
  margin: 0 0 5px 0;
  color: #2c3e50;
  font-size: 1.3em;
  font-weight: 600;
}

.popup-subtitle {
  color: #7f8c8d;
  font-size: 0.9em;
  font-weight: 500;
}

.popup-content {
  padding: 20px;
  line-height: 1.5;
}

.popup-description {
  margin-bottom: 16px;
  color: #34495e;
  font-size: 0.95em;
}

.key-points, .real-world-example, .next-steps, .pro-tip {
  margin-bottom: 16px;
}

.key-points h4, .real-world-example h4, .next-steps h4, .pro-tip h4 {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 0.9em;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.key-points ul {
  margin: 0;
  padding-left: 18px;
  list-style-type: none;
}

.key-points li {
  margin-bottom: 4px;
  color: #5d6d7e;
  font-size: 0.85em;
  position: relative;
}

.key-points li::before {
  content: "•";
  color: #3498db;
  font-weight: bold;
  position: absolute;
  left: -15px;
}

.real-world-example p, .next-steps p, .pro-tip p {
  margin: 0;
  color: #5d6d7e;
  font-size: 0.85em;
  background: #f8f9fa;
  padding: 10px;
  border-radius: 6px;
  border-left: 3px solid #3498db;
}

.pro-tip {
  background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #f39c12;
}

.pro-tip p {
  background: transparent;
  padding: 0;
  border: none;
  color: #8b4513;
  font-style: italic;
}

.popup-footer {
  padding: 15px 20px;
  background: rgba(52, 152, 219, 0.03);
  border-top: 1px solid rgba(52, 152, 219, 0.2);
  border-radius: 0 0 14px 14px;
  text-align: right;
  backdrop-filter: blur(5px);
}

.close-popup-btn {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9em;
  font-weight: 500;
  transition: background 0.2s ease;
}

.close-popup-btn:hover {
  background: #c0392b;
}

/* Popup positioning variants */
.popup-center {
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

/* Responsive popup */
@media (max-width: 768px) {
  .educational-popup {
    width: 90vw;
    max-width: 350px;
    max-height: 70vh;
  }

  .popup-center {
    width: 85vw !important;
    max-width: 320px;
  }
}

/* Enhanced existing styles */
.connection-line {
  transition: stroke-width 0.2s ease, opacity 0.2s ease;
}

.connection-line.highlighted {
  stroke-width: 3px;
  opacity: 0.8;
}

.box {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
}

.box:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

/* Old mode switcher CSS removed - using simple YES/NO toggle instead */

/* All old learning panel CSS removed - using simple YES/NO toggle only */

/* Container adjustments for learning mode */
/* Simple Learn Mode Switcher */
.learn-mode-switcher {
  position: fixed;
  top: 90px;
  right: 20px;
  z-index: 1300;
}

.learn-btn {
  padding: 10px 20px;
  border: 2px solid #3498db;
  background: white;
  color: #3498db;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 14px;
}

.learn-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.learn-btn.active {
  background: #28a745;
  color: white;
  border-color: #28a745;
  transform: scale(1.05);
}

/* Dynamic Learning Instruction - Simple & Clean */
.learning-instruction {
  background: linear-gradient(135deg, #e8f5e8 0%, #d4edda 100%);
  border: 1px solid #c3e6cb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: instructionFadeIn 0.4s ease-out;
}

.instruction-icon {
  font-size: 1.2em;
  flex-shrink: 0;
}

.learning-instruction p {
  margin: 0;
  color: #155724;
  font-weight: 500;
  font-size: 1em;
  line-height: 1.4;
}

@keyframes instructionFadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Learning Mode Box Styles */
.box-input {
  background: transparent;
  border: none;
  outline: none;
  width: 100%;
  height: 100%;
  text-align: center;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.box-input::placeholder {
  color: #ccc;
  opacity: 0.7;
  font-weight: normal;
}

/* Locked content maintains same width as text */
.locked-content {
  position: relative;
  display: inline-block;
  width: 100%;
}

.lock-text {
  opacity: 0;
  pointer-events: none;
  color: #999;
  background: rgba(255,255,255,0.8);
}

.lock-icon-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 14px;
  height: 14px;
  color: #6c757d;
  opacity: 0.6;
}

/* Unlocked content shows faded text with underlines */
.unlocked-content {
  position: relative;
  display: inline-block;
  width: 100%;
}

.unlocked-text {
  opacity: 0;
  pointer-events: none;
  color: #ccc;
  text-decoration: underline;
  text-decoration-style: solid;
  text-underline-offset: 2px;
  transition: opacity 0.2s ease;
}

/* Hide behind text when user is typing */
.unlocked-content:focus-within .unlocked-text {
  opacity: 0;
}

.box-input-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: transparent;
  border: none;
  outline: none;
  width: 100%;
  height: 100%;
  text-align: center;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.box-input-overlay::placeholder {
  opacity: 0;
}

/* Removed invisible text and overlay approach - using simple v-show instead */

/* Learning box states - keep same size and colors */
.box.learning-unlocked {
  /* No visual changes - just indicates it's unlocked */
}

.box.learning-locked {
  /* No visual changes - just shows lock icon */
}

.box.learning-completed {
  /* Subtle indication it's completed */
  box-shadow: 0 0 0 2px rgba(39, 174, 96, 0.3);
}

/* Navigation Header Styles */
.nav-header {
  background: linear-gradient(135deg, #2c3e50, #34495e);
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: relative;
  z-index: 1000;
}

.nav-title {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-link {
  background: transparent;
  border: 2px solid rgba(255,255,255,0.3);
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.nav-link:hover {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.5);
  transform: translateY(-1px);
}

.nav-link.active {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.8);
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

/* Keep existing focus mode and color palette styles intact */

/* Responsive */
@media (max-width: 768px) {
  .nav-header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .nav-title {
    font-size: 1.3rem;
  }

  .nav-links {
    gap: 10px;
  }

  .nav-link {
    font-size: 0.9rem;
    padding: 6px 12px;
  }

  .learning-instruction {
    padding: 12px;
    font-size: 0.9em;
  }

  .instruction-icon {
    font-size: 1.1em;
  }
}

</style>
