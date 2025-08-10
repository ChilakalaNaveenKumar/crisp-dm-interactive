<template>
  <div class="reference-model-container">
    <!-- Focus Mode Overlay -->
    <div v-if="animationStore.focusMode" class="focus-overlay" @click="handleOverlayClick">
      <!-- Curved Arrow SVG -->
      <svg class="curved-arrow-svg" ref="curvedArrowSvg">
        <defs>
          <marker id="arrowhead-ref" markerWidth="10" markerHeight="7"
                  refX="10" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3498db" />
          </marker>
        </defs>
        <path ref="curvedArrowPath" class="curved-arrow-path"
              marker-end="url(#arrowhead-ref)" />
      </svg>
    </div>

    <!-- Educational Popup - MOVED OUTSIDE focus-overlay for proper absolute positioning -->
    <div v-if="animationStore.popupData" ref="referencePopup" class="reference-popup" @click.stop>
        <div class="popup-header">
          <h3>{{ animationStore.popupData.title }}</h3>
        </div>
        <div class="popup-content">
          <p class="popup-description">{{ animationStore.popupData.description }}</p>

          <div class="tasks-outputs-table">
            <table>
              <thead>
                <tr>
                  <th>Tasks</th>
                  <th>Outputs</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(task, index) in animationStore.popupData.tasks" :key="index">
                  <td>{{ task }}</td>
                  <td>{{ animationStore.popupData.outputs[index] || '' }}</td>
                </tr>
                <!-- If there are more outputs than tasks, show remaining outputs -->
                <tr v-for="(output, index) in animationStore.popupData.outputs.slice(animationStore.popupData.tasks.length)" :key="'extra-' + index">
                  <td></td>
                  <td>{{ output }}</td>
                </tr>
              </tbody>
            </table>
          </div>


        </div>
        <div class="popup-footer">
          <button @click="handleCloseClick" class="close-popup-btn">✕ Close</button>
        </div>
      </div>

    <!-- Section Header -->
    <div class="section-header">
      <h1>CRISP-DM Reference Model</h1>
    </div>

    <!-- Introduction -->
    <div class="introduction">
      <p>The current process model for data mining provides an overview of the <strong>life cycle of a data mining project</strong>. It contains the phases of a project, their respective tasks, and the relationships between these tasks. At this description level, it is not possible to identify all relationships. Relationships could exist between any data mining tasks depending on the goals, the background, and the interest of the user—and most importantly—<strong>on the data</strong>.</p>
    </div>

    <!-- 50/50 Split Section -->
    <div class="split-section">
      <!-- Left: Interactive Circular Diagram -->
      <div class="diagram-container">
        <div class="interactive-diagram-wrapper" ref="diagramWrapper">
          <!-- Simple HTML/CSS Diagram (like original page 10.html) -->
          <div class="circular-diagram">
                                                <!-- Gray outer circle with integrated arrowheads (OUTSIDE the boxes) -->
            <svg class="outer-circle-svg" viewBox="0 0 600 600">
              <circle
                cx="300"
                cy="300"
                r="280"
                fill="none"
                stroke="#888"
                stroke-width="6"
                class="outer-circle-path"
              />
                                          <!-- Static arrowheads on the circle - bigger and thicker like original -->
              <g class="circle-arrowheads" style="opacity: 0;">
                <!-- Top arrow (pointing right/clockwise) -->
                <polygon points="290,12 310,20 290,28" fill="#666" stroke="#444" stroke-width="1" class="circle-arrowhead" />

                <!-- Right arrow (pointing down/clockwise) -->
                <polygon points="572,292 580,312 588,292" fill="#666" stroke="#444" stroke-width="1" class="circle-arrowhead" />

                <!-- Bottom arrow (pointing left/clockwise) -->
                <polygon points="310,572 290,580 310,588" fill="#666" stroke="#444" stroke-width="1" class="circle-arrowhead" />

                <!-- Left arrow (pointing up/clockwise) -->
                <polygon points="28,308 20,288 12,308" fill="#666" stroke="#444" stroke-width="1" class="circle-arrowhead" />
              </g>
            </svg>

            <!-- Phase boxes -->
            <div
              v-for="phase in phases"
              :key="phase.id"
              :class="`phase-box phase-${phase.id}`"
              :style="getPhaseStyle(phase)"
              @click="handlePhaseClick(phase.id)"
            >
              <span class="phase-text">{{ phase.name }}</span>
            </div>

            <!-- Central Data Icon -->
            <div class="data-center">
              <font-awesome-icon :icon="['fas', 'database']" />
              <span class="data-label">Data</span>
            </div>

            <!-- SVG for arrows only -->
            <svg class="arrows-svg" viewBox="0 0 600 600">
              <defs>
                <!-- Forward arrows - smaller heads -->
                <marker id="arrow-forward" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                  <polygon points="0,0 6,2 0,4" fill="#667eea"/>
                </marker>
                <!-- Success arrows -->
                <marker id="arrow-success" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                  <polygon points="0,0 6,2 0,4" fill="#52c41a"/>
                </marker>
                <!-- Backward arrows -->
                <marker id="arrow-backward" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                  <polygon points="0,0 6,2 0,4" fill="#8b5cf6"/>
                </marker>
                <!-- Feedback arrows -->
                <marker id="arrow-feedback" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                  <polygon points="0,0 6,2 0,4" fill="#f59e0b"/>
                </marker>
              </defs>
              <g class="connections-group"></g>
            </svg>
          </div>
        </div>
        <div class="figure-caption">Figure 2: Phases of the CRISP-DM reference model</div>
      </div>

      <!-- Right: Key Concepts -->
      <div class="key-concepts">
        <p>The life cycle of a data mining project consists of <strong>six phases</strong>, shown in Figure 2. The sequence of the phases is <strong>not rigid</strong>. Moving back and forth between different phases is always required. The outcome of each phase determines which phase, or particular task of a phase, has to be performed next. The arrows indicate the most important and frequent dependencies between phases.</p>
        <p>The outer circle in Figure 2 symbolizes the <strong>cyclical nature of data mining itself</strong>. Data mining does not end once a solution is deployed. The lessons learned during the process and from the deployed solution can trigger new, often more-focused business questions. Subsequent data mining processes will benefit from the experiences of previous ones.</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { referenceModelPopups } from '../data/referenceModelPopups.js'
import { useAnimationStore } from '../stores/animationStore.js'
import { gsap } from 'gsap'

export default {
  name: 'ReferenceModel',
  setup() {
    const animationStore = useAnimationStore()
    return { animationStore }
  },
  data() {
    return {
      interactionsEnabled: false,

      // Phase data with proper circular positioning
      phases: [
        {
          id: 'business-understanding',
          name: 'Business\nUnderstanding',
          angle: -90, // Top
          color: '#667eea'
        },
        {
          id: 'data-understanding',
          name: 'Data\nUnderstanding',
          angle: -30, // Top right
          color: '#667eea'
        },
        {
          id: 'data-preparation',
          name: 'Data\nPreparation',
          angle: 30, // Bottom right
          color: '#667eea'
        },
        {
          id: 'modeling',
          name: 'Modeling',
          angle: 90, // Bottom
          color: '#667eea'
        },
        {
          id: 'evaluation',
          name: 'Evaluation',
          angle: 150, // Bottom left
          color: '#764ba2'
        },
        {
          id: 'deployment',
          name: 'Deployment\n(END)',
          angle: 210, // Top left
          color: '#52c41a'
        }
      ],

      // Connection definitions
      connections: [
        { from: 'business-understanding', to: 'data-understanding', type: 'forward' },
        { from: 'data-understanding', to: 'data-preparation', type: 'forward' },
        { from: 'data-preparation', to: 'modeling', type: 'forward' },
        { from: 'modeling', to: 'evaluation', type: 'forward' },
        { from: 'evaluation', to: 'deployment', type: 'success' },
        { from: 'data-understanding', to: 'business-understanding', type: 'backward' },
        { from: 'modeling', to: 'data-preparation', type: 'backward' },
        { from: 'evaluation', to: 'business-understanding', type: 'feedback' }
      ]
    }
  },
  mounted() {
    this.initializePageAnimations()
    window.addEventListener('resize', this.handleResize)
    // No scroll listener - popup is static content
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
    // No scroll listener to remove
  },
  methods: {
    getPhaseStyle(phase) {
      // Calculate position on circle
      const centerX = 50 // 50% of container
      const centerY = 50 // 50% of container
      const radius = 36 // 36% from center (matches 360px circle in 500px container)

      const angleRad = (phase.angle * Math.PI) / 180
      const x = centerX + radius * Math.cos(angleRad)
      const y = centerY + radius * Math.sin(angleRad)

      return {
        backgroundColor: phase.color,
        top: `${y}%`,
        left: `${x}%`,
        transform: 'translate(-50%, -50%)'
      }
    },

    async initializePageAnimations() {

      // Set initial animation states
      this.setInitialStates()

      // Generate simple arrow paths
      // DON'T generate arrows initially - they'll be created dynamically!
      // this.generateSimpleArrows() // REMOVED - arrows should not exist initially

      // Start sequential animations
      setTimeout(() => this.startSequentialFlow(), 500)

      // TESTING: Expose test function globally
      window.testReferenceModelFocus = this.testFocusMode

      // TESTING: Auto-test DISABLED to prevent conflicts with manual clicks
      // setTimeout(() => {
      //   this.testFocusMode()
      // }, 8000)

      // TESTING: Add click listeners to all boxes for debugging
      // Simplified initialization without heavy DOM operations
      this.$nextTick(() => {
        const boxes = this.$el.querySelectorAll('.phase-box')
        boxes.forEach((box) => {
          box.style.zIndex = '1000'
          box.addEventListener('click', (e) => {
            e.stopPropagation()
            this.handlePhaseClick(box.classList[1]?.replace('phase-', ''))
          })
        })
      })
    },

            calculateArrowPoints(fromPhase, toPhase, connection) {
      // Individual box border intersection calculation (updated for new circle)
      const centerX = 300  // Updated for 600px viewBox
      const centerY = 300  // Updated for 600px viewBox
      const radius = 216   // 36% of 600px = 216px (matching CSS positioning)
      const boxWidth = 120
      const boxHeight = 50

      // Get exact box positions
      const fromAngleRad = (fromPhase.angle * Math.PI) / 180
      const toAngleRad = (toPhase.angle * Math.PI) / 180

      const fromCenterX = centerX + radius * Math.cos(fromAngleRad)
      const fromCenterY = centerY + radius * Math.sin(fromAngleRad)
      const toCenterX = centerX + radius * Math.cos(toAngleRad)
      const toCenterY = centerY + radius * Math.sin(toAngleRad)

      // Calculate box boundaries
      const fromBox = {
        left: fromCenterX - boxWidth/2,
        right: fromCenterX + boxWidth/2,
        top: fromCenterY - boxHeight/2,
        bottom: fromCenterY + boxHeight/2,
        centerX: fromCenterX,
        centerY: fromCenterY
      }

      const toBox = {
        left: toCenterX - boxWidth/2,
        right: toCenterX + boxWidth/2,
        top: toCenterY - boxHeight/2,
        bottom: toCenterY + boxHeight/2,
        centerX: toCenterX,
        centerY: toCenterY
      }

      // Find intersection points for each box individually
      const startPoint = this.getBoxIntersection(fromBox, toBox, true, connection)
      const endPoint = this.getBoxIntersection(toBox, fromBox, false, connection)

      return {
        startX: startPoint.x,
        startY: startPoint.y,
        endX: endPoint.x,
        endY: endPoint.y
      }
    },

                getBoxIntersection(sourceBox, targetBox, isStart, connection) {
      // Calculate direction from source to target
      const dx = targetBox.centerX - sourceBox.centerX
      const dy = targetBox.centerY - sourceBox.centerY
      const length = Math.sqrt(dx * dx + dy * dy)

      if (length === 0) {
        return { x: sourceBox.centerX, y: sourceBox.centerY }
      }

      // Normalize direction vector
      const dirX = dx / length
      const dirY = dy / length

      // Make arrows attach OUTSIDE the visual border of boxes
      // Phase boxes have 3px border, and we want a small gap outside
      const borderWidth = 3 // CSS border width
      const arrowGap = 5 // Gap between arrow tip and box border
      const totalGap = borderWidth + arrowGap

      // Expand the attachment area beyond the layout box
      const attachmentHalfWidth = (sourceBox.right - sourceBox.left) / 2 + totalGap
      const attachmentHalfHeight = (sourceBox.bottom - sourceBox.top) / 2 + totalGap

      // Find intersection with the visual border edge
      let t = Infinity

            // Check intersection with vertical edges (left/right)
      if (Math.abs(dirX) > 0.001) {
        const tVertical = (dirX > 0 ? attachmentHalfWidth : -attachmentHalfWidth) / dirX
        const yAtVertical = dirY * tVertical

        if (Math.abs(yAtVertical) <= attachmentHalfHeight && tVertical > 0) {
          t = Math.min(t, tVertical)
        }
      }

      // Check intersection with horizontal edges (top/bottom)
      if (Math.abs(dirY) > 0.001) {
        const tHorizontal = (dirY > 0 ? attachmentHalfHeight : -attachmentHalfHeight) / dirY
        const xAtHorizontal = dirX * tHorizontal

        if (Math.abs(xAtHorizontal) <= attachmentHalfWidth && tHorizontal > 0) {
          t = Math.min(t, tHorizontal)
        }
      }

      // If no intersection found, fallback
      if (t === Infinity) {
        return { x: sourceBox.centerX, y: sourceBox.centerY }
      }

      // Calculate intersection point relative to box center
      let intersectionX = sourceBox.centerX + dirX * t
      let intersectionY = sourceBox.centerY + dirY * t

      // Add offset for curved arrows to start/end at different points
      if (connection && (connection.type === 'backward' || connection.type === 'feedback')) {
        // Calculate perpendicular offset for start/end points
        const offset = 15 // Offset curved arrows from straight arrow points
        const perpX = -dirY * offset
        const perpY = dirX * offset

        // For start points, offset in one direction
        // For end points, offset in opposite direction
        if (isStart) {
          intersectionX += perpX
          intersectionY += perpY
        } else {
          intersectionX -= perpX  // Opposite direction for end points
          intersectionY -= perpY
        }
      }

      return { x: intersectionX, y: intersectionY }
    },

    generateSimpleArrows() {
      const svg = document.querySelector('.arrows-svg')
      const connectionsGroup = svg.querySelector('.connections-group')

      // Clear existing paths
      connectionsGroup.innerHTML = ''

      this.connections.forEach(connection => {
        const fromPhase = this.phases.find(p => p.id === connection.from)
        const toPhase = this.phases.find(p => p.id === connection.to)

        if (!fromPhase || !toPhase) return

                // Calculate exact box edge intersection points
        const { startX, startY, endX, endY } = this.calculateArrowPoints(fromPhase, toPhase, connection)

        // Create better paths with proper curve end points
        let pathData
        if (connection.type === 'feedback') {
          // Use straight line for feedback - cleaner look
          pathData = `M ${startX} ${startY} L ${endX} ${endY}`
                } else if (connection.type === 'backward') {
          // For curved arrows, curve to opposite side of straight arrows
          const curveOffset = 40 // Increased for more separation

          // Determine curve direction based on arrow position
          // If straight arrow goes right, curve up; if left, curve down
          const dx = endX - startX
          const dy = endY - startY

          // Calculate perpendicular direction for curve
          const length = Math.sqrt(dx * dx + dy * dy)
          const perpX = -dy / length * curveOffset
          const perpY = dx / length * curveOffset

          const midX = (startX + endX) / 2 + perpX
          const midY = (startY + endY) / 2 + perpY

          pathData = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`
        } else {
          // Straight line for forward arrows
          pathData = `M ${startX} ${startY} L ${endX} ${endY}`
        }

                // Create path element
        const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        pathElement.setAttribute('d', pathData)
        pathElement.setAttribute('class', `connection-arrow connection-${connection.type}`)
        pathElement.setAttribute('data-from', connection.from)
        pathElement.setAttribute('data-to', connection.to)
        pathElement.setAttribute('fill', 'none')
        pathElement.setAttribute('stroke', this.getConnectionColor(connection.type))
        pathElement.setAttribute('stroke-width', '3')
        pathElement.setAttribute('marker-end', `url(#arrow-${connection.type})`)

        connectionsGroup.appendChild(pathElement)
      })
    },

        setInitialStates() {

      // Hide all content initially
      gsap.set(['.section-header', '.introduction', '.split-section'], {
        opacity: 0,
        y: 30
      })

      // Show only gray circle initially (as you requested)
      gsap.set('.outer-circle-svg', { opacity: 0.5 })

      // Hide ALL phase boxes completely (they'll appear one by one)
      gsap.set('.phase-box', {
        opacity: 0,
        borderWidth: '0px'
      })

      // Hide all text
      gsap.set('.phase-text', { opacity: 0, scale: 0.8 })

      // COMPLETELY REMOVE all arrows initially (they don't exist yet!)
      const connectionsGroup = document.querySelector('.connections-group')
      if (connectionsGroup) {
        connectionsGroup.innerHTML = '' // Clear all arrows - they'll be created as needed
      }

            // Hide data center initially (will animate last)
      gsap.set('.data-center', { opacity: 0, scale: 0.8 })

      // Hide circle arrowheads initially (will show after everything completes)
      gsap.set('.circle-arrowheads', { opacity: 0 })

    },

    startSequentialFlow() {
      const masterTimeline = gsap.timeline({
        onComplete: () => {
          this.interactionsEnabled = true

          // FORCE ensure all boxes have their proper background colors
          this.phases.forEach(phase => {
            const boxElement = document.querySelector(`.phase-${phase.id}`)
            if (boxElement) {
              gsap.set(boxElement, { backgroundColor: phase.color })
            }
          })
        }
      })

      // Phase 1: Static content
      masterTimeline
        .to('.section-header', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
        .to('.introduction', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4')
        .to('.split-section', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')

      // Phase 2: Sequential box and arrow animations
      this.animateSequentialFlow(masterTimeline)
    },

    animateSequentialFlow(timeline, retryCount = 0) {
      // Ensure component is fully mounted before starting animation
      if (!this.$refs.diagramWrapper) {
        if (retryCount < 3) { // Max 3 retries for sequence
          setTimeout(() => this.animateSequentialFlow(timeline, retryCount + 1), 500)
        }
        return
      }

      const flowSequence = [
        'business-understanding',
        'data-understanding',
        'data-preparation',
        'modeling',
        'evaluation',
        'deployment'
      ]



      // INCREMENTAL FLOW: Box → Arrow → Box → Arrow (one at a time)
      flowSequence.forEach((phaseId, index) => {


        // Step 1: Draw this box (border + text)
        timeline.add(() => {

          this.animateBoxDrawing(phaseId)
        }, index === 0 ? '+=0.5' : '+=0.3')

        // Step 2: Draw arrow to NEXT box (if not last)
        if (index < flowSequence.length - 1) {
          const nextPhaseId = flowSequence[index + 1]
          timeline.add(() => {

            this.animateArrowDrawing(phaseId, nextPhaseId)
          }, '+=1.0') // Wait for box to complete
        }
      })

      // After main flow: show backward/feedback arrows
      timeline.add(() => {
        this.showIterativeArrows()
      }, '+=0.8')

      // Final: animate central data element with pulsing
      timeline.add(() => {
        this.animateDataCenter()
      }, '+=0.5')
    },

            animateBoxDrawing(phaseId, retryCount = 0) {
      // Check if component is fully mounted with retry limit
      if (!this.$refs.diagramWrapper) {
        if (retryCount < 5) { // Max 5 retries
          setTimeout(() => this.animateBoxDrawing(phaseId, retryCount + 1), 200)
        }
        return
      }

      const boxElement = document.querySelector(`.phase-${phaseId}`)
      const textElement = document.querySelector(`.phase-${phaseId} .phase-text`)

      if (!boxElement || !textElement) {
        if (retryCount < 5) { // Max 5 retries
          setTimeout(() => this.animateBoxDrawing(phaseId, retryCount + 1), 100)
        }
        return
      }

      // Wait for element to be fully rendered before getting bounds
      if (!boxElement.offsetParent) {
        if (retryCount < 5) { // Max 5 retries
          setTimeout(() => this.animateBoxDrawing(phaseId, retryCount + 1), 100)
        }
        return
      }



      // Get the phase data for color
      const phase = this.phases.find(p => p.id === phaseId)
      if (!phase) {
        return
      }

      // Create SVG border drawing animation exactly as you described
      // Double-check elements are still valid before getting bounds
      if (!boxElement || !textElement) {
        return
      }

      const boxRect = boxElement.getBoundingClientRect()
      const diagramWrapper = this.$refs.diagramWrapper
      if (!diagramWrapper) {
        if (retryCount < 5) { // Max 5 retries
          setTimeout(() => this.animateBoxDrawing(phaseId, retryCount + 1), 100)
        }
        return
      }
      const diagramRect = diagramWrapper.getBoundingClientRect()

      // Create SVG overlay for border drawing
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.style.position = 'absolute'
      svg.style.top = '0'
      svg.style.left = '0'
      svg.style.width = '100%'
      svg.style.height = '100%'
      svg.style.pointerEvents = 'none'
      svg.style.zIndex = '25'

      // Calculate box position in SVG coordinates
      const boxX = (boxRect.left - diagramRect.left) * (500 / diagramRect.width)
      const boxY = (boxRect.top - diagramRect.top) * (500 / diagramRect.height)
      const boxW = boxRect.width * (500 / diagramRect.width)
      const boxH = boxRect.height * (500 / diagramRect.height)

      // Create border paths (2 sides - top and right)
      const topBorder = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      topBorder.setAttribute('d', `M ${boxX} ${boxY} L ${boxX + boxW} ${boxY}`)
      topBorder.setAttribute('stroke', phase.color)
      topBorder.setAttribute('stroke-width', '3')
      topBorder.setAttribute('fill', 'none')

      const rightBorder = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      rightBorder.setAttribute('d', `M ${boxX + boxW} ${boxY} L ${boxX + boxW} ${boxY + boxH}`)
      rightBorder.setAttribute('stroke', phase.color)
      rightBorder.setAttribute('stroke-width', '3')
      rightBorder.setAttribute('fill', 'none')

      const bottomBorder = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      bottomBorder.setAttribute('d', `M ${boxX + boxW} ${boxY + boxH} L ${boxX} ${boxY + boxH}`)
      bottomBorder.setAttribute('stroke', phase.color)
      bottomBorder.setAttribute('stroke-width', '3')
      bottomBorder.setAttribute('fill', 'none')

      const leftBorder = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      leftBorder.setAttribute('d', `M ${boxX} ${boxY + boxH} L ${boxX} ${boxY}`)
      leftBorder.setAttribute('stroke', phase.color)
      leftBorder.setAttribute('stroke-width', '3')
      leftBorder.setAttribute('fill', 'none')

      svg.appendChild(topBorder)
      svg.appendChild(rightBorder)
      svg.appendChild(bottomBorder)
      svg.appendChild(leftBorder)
      diagramWrapper.appendChild(svg)

      // Set up stroke drawing
      const borders = [topBorder, rightBorder, bottomBorder, leftBorder]
      borders.forEach(border => {
        const length = border.getTotalLength()
        border.style.strokeDasharray = length
        border.style.strokeDashoffset = length
      })

            // Animation timeline exactly as you requested
      const timeline = gsap.timeline()

      // Step 1: Draw borders on 2 sides (top and right) from 0% to 100%
      timeline
        .to([topBorder, rightBorder], {
          strokeDashoffset: 0,
          duration: 0.4,
          ease: 'power2.inOut'
        })
        // Step 2: Complete the box (bottom and left borders)
        .to([bottomBorder, leftBorder], {
          strokeDashoffset: 0,
          duration: 0.4,
          ease: 'power2.inOut'
        }, '-=0.1')
        // Step 3: Show empty box first (transparent background)
        .set(boxElement, {
          opacity: 1,
          backgroundColor: 'transparent',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: phase.color
        })
        // Step 4: Fill background color AFTER border is complete
        .to(boxElement, {
          backgroundColor: phase.color,
          duration: 0.3,
          ease: 'power2.out'
        })
        // Step 5: Remove SVG overlay and reveal text
        .call(() => {
          svg.remove()
        })
        .to(textElement, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        })
    },

    animateArrowDrawing(fromId, toId) {

      // Find the connection data
      const connection = this.connections.find(conn =>
        conn.from === fromId && conn.to === toId
      )

      if (!connection) {
        return
      }

      // CREATE the arrow element (it doesn't exist yet!)
      const connectionsGroup = document.querySelector('.connections-group')
      if (!connectionsGroup) return

      // Generate the arrow path using existing logic
      const fromPhase = this.phases.find(p => p.id === connection.from)
      const toPhase = this.phases.find(p => p.id === connection.to)

      if (!fromPhase || !toPhase) {
        return
      }

      // Calculate exact box edge intersection points
      const { startX, startY, endX, endY } = this.calculateArrowPoints(fromPhase, toPhase, connection)

      // Create path data with proper curves
      let pathData
      if (connection.type === 'feedback') {
        // Use straight line for feedback - cleaner look
        pathData = `M ${startX} ${startY} L ${endX} ${endY}`
      } else if (connection.type === 'backward') {
        // For curved arrows, curve to opposite side of straight arrows
        const curveOffset = 40 // Increased for more separation

        // Determine curve direction based on arrow position
        const dx = endX - startX
        const dy = endY - startY

        // Calculate perpendicular direction for curve
        const length = Math.sqrt(dx * dx + dy * dy)
        const perpX = -dy / length * curveOffset
        const perpY = dx / length * curveOffset

        const midX = (startX + endX) / 2 + perpX
        const midY = (startY + endY) / 2 + perpY

        pathData = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`
      } else {
        // Straight line for forward arrows
        pathData = `M ${startX} ${startY} L ${endX} ${endY}`
      }

      // Create the SVG path element
      const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      pathElement.setAttribute('d', pathData)
      pathElement.setAttribute('class', `connection-arrow connection-${connection.type}`)
      pathElement.setAttribute('data-from', connection.from)
      pathElement.setAttribute('data-to', connection.to)
      pathElement.setAttribute('fill', 'none')
      pathElement.setAttribute('stroke', this.getConnectionColor(connection.type))
      pathElement.setAttribute('stroke-width', '3')
      pathElement.setAttribute('marker-end', `url(#arrow-${connection.type})`)

      // Add to DOM
      connectionsGroup.appendChild(pathElement)

      // Get the total length for stroke animation
      const pathLength = pathElement.getTotalLength()

      // Set up the stroke drawing (start from 0%)
      gsap.set(pathElement, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        opacity: 1
      })

      // Animate arrow drawing from 0% to 100%
      gsap.to(pathElement, {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
        }
      })
    },

    showIterativeArrows() {

      // Find all backward and feedback connections
      const iterativeConnections = this.connections.filter(conn =>
        conn.type === 'backward' || conn.type === 'feedback'
      )

      const connectionsGroup = document.querySelector('.connections-group')
      if (!connectionsGroup) return

      // Create and animate each iterative arrow
      iterativeConnections.forEach((connection, index) => {
        // Generate the arrow path using existing logic
        const fromPhase = this.phases.find(p => p.id === connection.from)
        const toPhase = this.phases.find(p => p.id === connection.to)

        if (!fromPhase || !toPhase) return

        // Calculate exact box edge intersection points
        const { startX, startY, endX, endY } = this.calculateArrowPoints(fromPhase, toPhase, connection)

        // Create path data with proper curves
        let pathData
        if (connection.type === 'feedback') {
          // Use straight line for feedback - cleaner look
          pathData = `M ${startX} ${startY} L ${endX} ${endY}`
        } else if (connection.type === 'backward') {
          // For curved arrows, curve to opposite side of straight arrows
          const curveOffset = 40 // Increased for more separation

          // Determine curve direction based on arrow position
          const dx = endX - startX
          const dy = endY - startY

          // Calculate perpendicular direction for curve
          const length = Math.sqrt(dx * dx + dy * dy)
          const perpX = -dy / length * curveOffset
          const perpY = dx / length * curveOffset

          const midX = (startX + endX) / 2 + perpX
          const midY = (startY + endY) / 2 + perpY

          pathData = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`
        } else {
          // Straight line for forward arrows
          pathData = `M ${startX} ${startY} L ${endX} ${endY}`
        }

        // Create the SVG path element
        const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        pathElement.setAttribute('d', pathData)
        pathElement.setAttribute('class', `connection-arrow connection-${connection.type}`)
        pathElement.setAttribute('data-from', connection.from)
        pathElement.setAttribute('data-to', connection.to)
        pathElement.setAttribute('fill', 'none')
        pathElement.setAttribute('stroke', this.getConnectionColor(connection.type))
        pathElement.setAttribute('stroke-width', '3')
        pathElement.setAttribute('marker-end', `url(#arrow-${connection.type})`)

        // Add to DOM
        connectionsGroup.appendChild(pathElement)

        // Get the total length for stroke animation
        const pathLength = pathElement.getTotalLength()

        // Set up and animate the stroke drawing with stagger
        gsap.set(pathElement, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
          opacity: 1
        })

        gsap.to(pathElement, {
          strokeDashoffset: 0,
          duration: 0.8,
          delay: index * 0.2, // Stagger the arrows
          ease: 'power2.inOut'
        })
      })
    },

    animateDataCenter() {

      gsap.timeline()
        .to('.data-center', {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.3)'
        })
        // Highlight the database icon
        .to('.data-center svg', {
          color: '#3498db',
          scale: 1.2,
          duration: 0.3,
          ease: 'power2.out'
        }, '-=0.2')
        .to('.data-center', {
          scale: 1.1,
          duration: 0.4,
          yoyo: true,
          repeat: 3,
          ease: 'sine.inOut'
        }, '-=0.1')
        // Return icon to normal
        .to('.data-center svg', {
          color: '#4b5563',
          scale: 1,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.3')
        // Show circle arrowheads to represent continuous cyclical nature
        .to('.circle-arrowheads', {
          opacity: 1,
          duration: 1.0,
          ease: 'power2.out',
          onComplete: () => {
          }
        }, '+=0.5')
    },

    getConnectionColor(type) {
      const colors = {
        forward: '#667eea',
        success: '#52c41a',
        backward: '#8b5cf6',
        feedback: '#f59e0b'
      }
      return colors[type] || '#667eea'
    },

                                                                handlePhaseClick(phaseId) {

      // FORCE ENABLE for manual clicks - bypass animation check

      // Ensure arrows are visible before entering focus mode
      gsap.set('.arrows-svg path', { opacity: 1 })

      this.enterFocusMode(phaseId)
    },

    // TEST FUNCTION - Force focus mode to work
    testFocusMode() {
      const testPhaseId = 'data-preparation'

      // Force enable interactions
      this.interactionsEnabled = true

      // Test 1: Direct box highlighting
      const testBox = document.querySelector(`.phase-${testPhaseId}`)

      if (testBox) {
        testBox.classList.add('focused')
        gsap.to(testBox, {
          scale: 1.05,
          borderWidth: '4px',
          borderColor: '#667eea',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
          duration: 0.5,
          ease: 'back.out(1.2)',
          onComplete: () => {
          }
        })
      }

      // Test 2: Force call focus mode after delay
      setTimeout(() => {
        this.handlePhaseClick(testPhaseId)
      }, 2000)
    },

    enterFocusMode(phaseId) {

      const popupData = referenceModelPopups[phaseId]
      if (!popupData) {
        return
      }

      const selectedBox = document.querySelector(`.phase-${phaseId}`)
      if (!selectedBox) {
        return
      }

                  // Calculate optimal popup position RELATIVE TO CONTAINER (for absolute positioning)
      if (!selectedBox) {
        return
      }
      const boxRect = selectedBox.getBoundingClientRect()
      const containerElement = this.$el
      if (!containerElement) {
        return
      }
      const containerRect = containerElement.getBoundingClientRect()

      // Convert to container-relative coordinates
      const boxRelativeToContainer = {
        left: boxRect.left - containerRect.left,
        right: boxRect.right - containerRect.left,
        top: boxRect.top - containerRect.top,
        bottom: boxRect.bottom - containerRect.top,
        width: boxRect.width,
        height: boxRect.height
      }


                  // Dynamic popup dimensions relative to container
      const estimatedPopupWidth = Math.min(600, containerRect.width * 0.6) // Max 60% of container
      const estimatedPopupHeight = Math.min(500, containerRect.height * 0.7) // Max 70% of container
      const margin = 60 // Fixed margin between box and popup
      const containerMargin = 20 // Margin from container edges

      // Smart boundary detection using container coordinates
      let popupPosition = null

      // Option 1: Right side of box
      const rightSideX = boxRelativeToContainer.right + margin
      if (rightSideX + estimatedPopupWidth <= containerRect.width - containerMargin) {
        popupPosition = {
          x: rightSideX,
          y: Math.max(containerMargin,
              Math.min(boxRelativeToContainer.top - estimatedPopupHeight / 2 + boxRelativeToContainer.height / 2,
                      containerRect.height - estimatedPopupHeight - containerMargin)),
          side: 'right'
        }
      }

      // Option 2: Left side of box (if right side doesn't fit)
      if (!popupPosition) {
        const leftSideX = boxRelativeToContainer.left - estimatedPopupWidth - margin
        if (leftSideX >= containerMargin) {
          popupPosition = {
            x: leftSideX,
            y: Math.max(containerMargin,
                Math.min(boxRelativeToContainer.top - estimatedPopupHeight / 2 + boxRelativeToContainer.height / 2,
                        containerRect.height - estimatedPopupHeight - containerMargin)),
            side: 'left'
          }
        }
      }

      // Option 3: Above or below box (if neither side fits)
      if (!popupPosition) {
        const centerX = Math.max(containerMargin,
                        Math.min(boxRelativeToContainer.left + boxRelativeToContainer.width / 2 - estimatedPopupWidth / 2,
                                containerRect.width - estimatedPopupWidth - containerMargin))

        // Try below first
        const belowY = boxRelativeToContainer.bottom + margin
        if (belowY + estimatedPopupHeight <= containerRect.height - containerMargin) {
          popupPosition = { x: centerX, y: belowY, side: 'below' }
        } else {
          // Try above
          const aboveY = boxRelativeToContainer.top - estimatedPopupHeight - margin
          if (aboveY >= containerMargin) {
            popupPosition = { x: centerX, y: aboveY, side: 'above' }
          } else {
            // Last resort: center in container
            popupPosition = {
              x: Math.max(containerMargin, (containerRect.width - estimatedPopupWidth) / 2),
              y: Math.max(containerMargin, (containerRect.height - estimatedPopupHeight) / 2),
              side: 'center'
            }
          }
        }
      }



      // Set popup position IMMEDIATELY to prevent left-to-right jump

            // Add focused class to the selected box (CRITICAL: This was missing!)
      selectedBox.classList.add('focused')

      // FIRST: Update store to show popup (but it will be hidden initially)
      this.animationStore.enterFocusMode(phaseId, popupData, [])
      this.animationStore.setPopupPosition(popupPosition)

            // Use $nextTick to ensure DOM updates before positioning
      this.$nextTick(() => {
        // SECOND: Set popup position while it's hidden
        const popup = this.$refs.referencePopup
        if (popup) {

                                        // Set position relative to container (absolute positioning)
          gsap.set(popup, {
            left: popupPosition.x + 'px',
            top: popupPosition.y + 'px',
            x: 0,
            y: 0,
            opacity: 0,
            scale: 0.9,
            visibility: 'hidden'
          })


          // THIRD: Start animation with final position (no adjustment needed with container-relative positioning)
          this.animateFocusMode(phaseId, selectedBox, popupPosition)
        } else {
        }
      })
    },

    animateFocusMode(phaseId, selectedBox, popupPosition) {
      const focusTimeline = gsap.timeline()

      // Phase 1: Slightly dim non-focused elements (keep them clearly visible)
      focusTimeline
        .to('.phase-box:not(.focused)', {
          opacity: 0.7,
          scale: 0.98,
          duration: 0.4,
          ease: 'power2.out'
        })
        .to('.arrows-svg path', {
          opacity: 0.6,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.4')
        .to('.data-center', {
          opacity: 0.6,
          scale: 0.98,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.4')

      // Phase 2: Highlight focused box - add focused class first
      if (selectedBox) {
        // Add focused class to prevent dimming
        selectedBox.classList.add('focused')

        // Get the phase data for proper color
        const phaseData = this.phases.find(p => p.id === phaseId)
        const phaseColor = phaseData ? phaseData.color : '#667eea'

                // Simplified, faster animation
        gsap.set(selectedBox, {
          scale: 1.1,
          borderWidth: '4px',
          borderColor: '#3498db',
          backgroundColor: phaseColor,
          boxShadow: '0 8px 25px rgba(52, 152, 219, 0.4)'
        })

        // Immediate arrow and popup display for better performance
        this.drawCurvedArrow(selectedBox, popupPosition)

        const popup = this.$refs.referencePopup
        if (popup) {
          gsap.set(popup, {
            visibility: 'visible',
            opacity: 1,
            scale: 1,
            y: 0
          })
        }
      }
    },

    exitFocusMode() {

      // Remove focused class from all boxes
      document.querySelectorAll('.phase-box.focused').forEach(box => {
        box.classList.remove('focused')
      })

      // Hide popup FIRST, then update store
      const popup = this.$refs.referencePopup
      if (popup) {
        gsap.to(popup, {
          opacity: 0,
          scale: 0.9,
          duration: 0.3,
          ease: 'power2.out',
          onComplete: () => {
            gsap.set(popup, { visibility: 'hidden' })
            this.animationStore.exitFocusMode()
          }
        })
      } else {
        this.animationStore.exitFocusMode()
      }

      // Reset all elements to normal state with original phase colors
      const exitTimeline = gsap.timeline()

      // Reset each phase box to its original color
      this.phases.forEach(phase => {
        const phaseBox = document.querySelector(`.phase-${phase.id}`)
        if (phaseBox) {
          exitTimeline.to(phaseBox, {
            scale: 1,
            borderWidth: '3px',
            borderColor: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            backgroundColor: phase.color, // Restore original phase color
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out'
          }, 0) // Start all at the same time with delay 0
        } else {
        }
      })

      // Chain additional timeline animations
      exitTimeline
        .to('.arrows-svg path', {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out'
        }, '-=0.3')
        .to('.data-center', {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        }, '-=0.3')

    },

    handleOverlayClick() {
      this.exitFocusMode()
    },

    handleCloseClick() {
      this.exitFocusMode()
    },

        // No scroll handler needed - popup is static content that scrolls naturally



    drawCurvedArrow(fromElement, toPosition) {


      const arrowPath = this.$refs.curvedArrowPath
      if (!arrowPath) {
        return
      }

      const pathData = this.createCurvedArrowPath(fromElement, toPosition)

      if (!pathData) {
        return
      }

      arrowPath.setAttribute('d', pathData)

      // TEST: Add a simple test path to see if SVG is working
      // arrowPath.setAttribute('d', 'M 100 100 L 300 200') // Simple test line

      // Animate arrow drawing
      const pathLength = arrowPath.getTotalLength()


      arrowPath.style.strokeDasharray = pathLength
      arrowPath.style.strokeDashoffset = pathLength

      gsap.to(arrowPath, {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          // Arrow animation complete
        }
      })
    },

                                                        createCurvedArrowPath(fromElement, toPosition) {
      // Get current scroll position
      const scrollX = window.pageXOffset || document.documentElement.scrollLeft
      const scrollY = window.pageYOffset || document.documentElement.scrollTop

      const fromRect = fromElement.getBoundingClientRect()
      const popup = this.$refs.referencePopup
      if (!popup) {
        return ''
      }

      const popupRect = popup.getBoundingClientRect()

      // Get container rect for coordinate conversion
      const containerElement = this.$el
      const containerRect = containerElement.getBoundingClientRect()



      let fromX, fromY, toX, toY

                  // From: Box edge closest to popup (not center)
      const boxCenterX = fromRect.left + fromRect.width / 2
      const popupCenterX = popupRect.left + popupRect.width / 2

      // Determine which side of box to start from
      if (boxCenterX < popupCenterX) {
        // Popup is to the right - start from right edge of box
        fromX = fromRect.right
      } else {
        // Popup is to the left - start from left edge of box
        fromX = fromRect.left
      }
      fromY = fromRect.top + fromRect.height / 2 // Box center vertically

      // To: Popup closest edge
      if (boxCenterX < popupCenterX) {
        // Box is to the left of popup - connect to left edge
        toX = popupRect.left - 10 // 10px gap
      } else {
        // Box is to the right of popup - connect to right edge
        toX = popupRect.right + 10 // 10px gap
      }
      toY = popupRect.top + 60 // Upper portion of popup



      // Create simple straight line path
      return `M ${fromX} ${fromY} L ${toX} ${toY}`
    },

    handleResize() {
      if (this.interactionsEnabled) {
        // DON'T regenerate arrows on resize - they're created dynamically
        // this.generateSimpleArrows() // REMOVED
      }
    }
  }
}
</script>

<style>
.reference-model-container {
  position: relative; /* Enable absolute positioning for popup */
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f8f9fa;
  min-height: 100vh;
  padding: 20px;
  color: #333;
}

.section-header {
  background: linear-gradient(135deg, #2c3e50, #34495e);
  color: white;
  padding: 30px;
  text-align: center;
  border-radius: 12px 12px 0 0;
}

.section-header h1 {
  font-size: 2.2rem;
  font-weight: 600;
  margin: 0;
}

.introduction {
  padding: 30px;
  background: white;
  border-bottom: 1px solid #e9ecef;
}

.introduction p {
  font-size: 17px;
  line-height: 1.7;
  color: #444;
  margin: 0 auto;
  text-align: justify;
}

.split-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px;
  background: white;
  align-items: start;
}

.diagram-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.interactive-diagram-wrapper {
  width: 500px;
  height: 500px;
  position: relative;
}

.circular-diagram {
  width: 100%;
  height: 100%;
  position: relative;
}

/* Gray outer circle with integrated arrowheads (OUTSIDE boxes) */
.outer-circle-svg {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 600px;
  height: 600px;
  transform: translate(-50%, -50%);
  z-index: 1;
  opacity: 0.5; /* Initially visible like before */
}

.outer-circle-path {
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
}

/* Static circle arrowheads - bigger and thicker */
.circle-arrowheads {
  opacity: 0;
  transition: opacity 1s ease-in-out;
}

.circle-arrowhead {
  opacity: 1;
}

.phase-box {
  position: absolute;
  width: 120px;
  height: 50px;
  border-radius: 8px;
  border: 3px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.2s ease;
}

.phase-text {
  color: white;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  white-space: pre-line;
  pointer-events: none;
}

/* Focused box styling */
.phase-box.focused {
  z-index: 100 !important;
  position: relative;
}

.data-center {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  background: white;
  border: 2px solid #ddd;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%);
  z-index: 20;
}

.data-center svg {
  font-size: 18px;
  color: #4b5563;
  margin-bottom: 2px;
  width: 18px;
  height: 18px;
}

.data-label {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
}

.arrows-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 15;
  pointer-events: none;
}

.figure-caption {
  text-align: center;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  font-style: italic;
}

.key-concepts {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.key-concepts p {
  font-size: 16px;
  line-height: 1.7;
  color: #444;
  text-align: justify;
}

.key-concepts strong {
  color: #2c3e50;
}



/* Focus System Styles */
.focus-overlay {
  position: absolute; /* Static overlay - scrolls with content */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.02);
  z-index: 1400;
  cursor: pointer;
  pointer-events: auto; /* Allow clicking on overlay to close popup */
}

.focus-overlay .curved-arrow-svg {
  pointer-events: none;
}

/* Popup is now outside focus-overlay, so it has natural pointer events */
.reference-popup {
  pointer-events: auto;
}

.reference-popup .close-popup-btn {
  pointer-events: auto;
}

/* Box States - CRITICAL: These were missing! */
.phase-box.focused {
  z-index: 999;
  position: relative;
  border: 3px solid #3498db !important;
  /* Background will be set dynamically based on phase color */
}

.phase-box.dimmed {
  transition: all 0.4s ease;
}

/* Curved Arrow */
.curved-arrow-svg {
  position: fixed; /* Fixed to viewport to match document coordinates */
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1001;
  pointer-events: none;
}

.curved-arrow-path {
  fill: none;
  stroke: #3498db; /* Back to blue color */
  stroke-width: 2; /* Normal thickness */
  opacity: 0.8; /* Normal opacity */
}

.reference-popup {
  position: absolute; /* Absolute positioning relative to container */
  /* Responsive width using clamp for better mobile/tablet support */
  min-width: clamp(300px, 40vw, 500px); /* Responsive minimum width */
  max-width: clamp(400px, 60vw, 800px); /* Responsive maximum width */
  width: auto; /* Let content determine width */
  max-height: clamp(400px, 70vh, 600px); /* Responsive height */
  background: white;
  border-radius: clamp(12px, 2vw, 16px); /* Responsive border radius */
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2);
  border: 2px solid rgba(52, 152, 219, 0.3);
  z-index: 1500; /* Higher than focus-overlay (1400) */
  cursor: default;
  overflow-y: auto;
  pointer-events: auto;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  /* Position will be set by GSAP left/top, not transforms */
  /* Start invisible to prevent flash */
  opacity: 0;
  visibility: hidden;
}

.popup-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: clamp(15px, 3vw, 20px); /* Responsive padding */
}

.popup-header h3 {
  margin: 0 0 5px 0;
  font-size: clamp(1rem, 2.5vw, 1.125rem); /* Responsive header size */
  font-weight: 600;
}

.popup-subtitle {
  font-size: clamp(0.75rem, 1.5vw, 0.8125rem); /* Responsive subtitle */
  opacity: 0.9;
}

.popup-content {
  padding: clamp(15px, 3vw, 20px); /* Responsive padding */
  max-height: 60vh; /* Use viewport height for better responsiveness */
  overflow-y: auto;
  line-height: 1.5;
}

/* Tasks and Outputs Table Styling */
.tasks-outputs-table {
  margin: 20px 0;
}

.tasks-outputs-table table {
  width: 100%;
  border-collapse: collapse;
  font-size: clamp(0.8rem, 1.8vw, 0.95rem); /* Responsive table text */
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
}

.tasks-outputs-table thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.tasks-outputs-table th {
  padding: clamp(8px, 2vw, 12px) clamp(12px, 3vw, 16px); /* Responsive padding */
  text-align: left;
  font-weight: 600;
  font-size: clamp(0.9rem, 2.2vw, 1.1rem); /* Responsive header text */
}

.tasks-outputs-table th:first-child {
  width: 50%;
}

.tasks-outputs-table th:last-child {
  width: 50%;
}

.tasks-outputs-table tbody tr {
  border-bottom: 1px solid #e9ecef;
}

.tasks-outputs-table tbody tr:nth-child(even) {
  background-color: #f8f9fa;
}

.tasks-outputs-table tbody tr:hover {
  background-color: #e3f2fd;
}

.tasks-outputs-table td {
  padding: clamp(8px, 2vw, 12px) clamp(12px, 3vw, 16px); /* Responsive padding */
  color: #34495e;
  line-height: 1.5;
  vertical-align: top;
}

.tasks-outputs-table td:empty {
  background-color: #f8f9fa;
}

.popup-description {
  font-size: clamp(0.85rem, 2vw, 0.875rem); /* Responsive description text */
  line-height: 1.6;
  color: #444;
  margin-bottom: 16px;
}

.key-points h4,
.real-world-example h4,
.pro-tip h4 {
  font-size: 13px;
  font-weight: 600;
  color: #667eea;
  margin: 16px 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.key-points ul {
  margin: 0;
  padding-left: 16px;
  list-style: none;
}

.key-points li {
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 4px;
  position: relative;
}

.key-points li::before {
  content: '•';
  color: #667eea;
  font-weight: bold;
  position: absolute;
  left: -12px;
}

.real-world-example,
.pro-tip {
  padding: 12px;
  border-radius: 6px;
  margin: 16px 0;
}

.real-world-example {
  background: #e8f4fd;
  border-left: 3px solid #667eea;
}

.pro-tip {
  background: #fff3cd;
  border-left: 3px solid #ffc107;
}

.real-world-example p,
.pro-tip p {
  font-size: 13px;
  line-height: 1.5;
  color: #555;
  margin: 0;
}

.popup-footer {
  padding: 16px 20px;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: right;
}

.close-popup-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.close-popup-btn:hover {
  background: #5a6fd8;
}

@media (max-width: 768px) {
  .split-section {
    grid-template-columns: 1fr;
    gap: 25px;
    padding: 25px;
  }

  .interactive-diagram-wrapper {
    width: 100%;
    height: 400px;
  }
}
</style>
