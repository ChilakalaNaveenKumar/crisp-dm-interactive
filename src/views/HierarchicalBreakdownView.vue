<!-- This will contain the current App.vue content -->
<template>
  <div>
    <!-- Color Palette Switcher -->
    <ColorPaletteSwitcher />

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

    <!-- Main Content Container -->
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

        <p>The CRISP-DM methodology is described in terms of a hierarchical process model, consisting of sets of tasks described at four levels of abstraction (from general to specific): phase, generic task, specialized task, and process instance (see figure 1).</p>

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

      <!-- Interactive Diagram Section -->
      <div class="diagram-wrapper">
        <div class="content">
          <div class="diagram-section" ref="diagram">
            <h3 class="diagram-title">Figure 1: Four Level Breakdown Visualization</h3>

            <!-- Learning Mode Instructions -->
            <div v-if="animationStore.currentMode === 'LEARN'" class="learning-instruction">
              <span class="instruction-icon">🎯</span>
              <span class="instruction-text">{{ getCurrentLearningInstruction() }}</span>
            </div>

            <svg class="connections-svg" ref="connectionsSvg"></svg>

            <!-- Dynamic Levels Rendering -->
            <div v-for="level in levelsData" :key="level.id" :class="['level', level.className]" :data-level="level.level">
              <div class="level-label">{{ level.name }}</div>
              <div class="level-content">
                <div class="level-description">{{ level.description }}</div>
                <div class="boxes-container">
                  <!-- Handle specialized-tasks special layout -->
                  <template v-if="level.specialLayout">
                    <div class="left-group">
                      <div v-for="box in level.leftBoxes" :key="box.id" :class="getBoxClasses(box.id)" :data-id="box.id" @click="handleBoxClick" @mouseenter="handleBoxHover" @mouseleave="handleBoxLeave">
                        <!-- Learning Mode: Show input or completed text -->
                        <div v-if="isLearningMode" class="box-content">
                          <!-- Locked Content (maintains width) -->
                          <div v-show="!isBoxUnlocked(box.id)" class="locked-content">
                            <span class="lock-text">{{ box.text }}</span>
                            <div class="lock-icon-overlay">
                              <svg class="lock-icon" viewBox="0 0 24 24" width="16" height="16">
                                <path fill="currentColor" d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
                              </svg>
                            </div>
                          </div>
                          <!-- Unlocked Content -->
                          <div v-show="isBoxUnlocked(box.id)" class="unlocked-content">
                            <span v-show="!isBoxCompleted(box.id)" class="unlocked-text">{{ box.text }}</span>
                            <input v-show="!isBoxCompleted(box.id)" v-model="userAnswers[box.id]" type="text" class="box-input" :placeholder="getPlaceholderForBox(box.id)" @input="validateAnswer(box.id)" />
                            <div v-show="isBoxCompleted(box.id)" class="completed-answer">{{ userAnswers[box.id] }}</div>
                            <div v-show="isBoxUnlocked(box.id) && !isBoxCompleted(box.id)" class="box-input-overlay"></div>
                          </div>
                        </div>
                        <!-- View Mode: Static Text -->
                        <template v-else>
                          {{ box.text }}
                        </template>
                      </div>
                    </div>
                    <div class="gap"></div>
                    <div class="right-group">
                      <div v-for="box in level.rightBoxes" :key="box.id" :class="getBoxClasses(box.id)" :data-id="box.id" @click="handleBoxClick" @mouseenter="handleBoxHover" @mouseleave="handleBoxLeave">
                        <!-- Same template structure as left group -->
                        <div v-if="isLearningMode" class="box-content">
                          <!-- Locked Content (maintains width) -->
                          <div v-show="!isBoxUnlocked(box.id)" class="locked-content">
                            <span class="lock-text">{{ box.text }}</span>
                            <div class="lock-icon-overlay">
                              <svg class="lock-icon" viewBox="0 0 24 24" width="16" height="16">
                                <path fill="currentColor" d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
                              </svg>
                            </div>
                          </div>
                          <!-- Unlocked Content -->
                          <div v-show="isBoxUnlocked(box.id)" class="unlocked-content">
                            <span v-show="!isBoxCompleted(box.id)" class="unlocked-text">{{ box.text }}</span>
                            <input v-show="!isBoxCompleted(box.id)" v-model="userAnswers[box.id]" type="text" class="box-input" :placeholder="getPlaceholderForBox(box.id)" @input="validateAnswer(box.id)" />
                            <div v-show="isBoxCompleted(box.id)" class="completed-answer">{{ userAnswers[box.id] }}</div>
                            <div v-show="isBoxUnlocked(box.id) && !isBoxCompleted(box.id)" class="box-input-overlay"></div>
                          </div>
                        </div>
                        <template v-else>
                          {{ box.text }}
                        </template>
                      </div>
                    </div>
                  </template>
                  <!-- Regular boxes layout -->
                  <template v-else>
                    <div v-for="box in level.boxes" :key="box.id" :class="getBoxClasses(box.id)" :data-id="box.id" @click="handleBoxClick" @mouseenter="handleBoxHover" @mouseleave="handleBoxLeave">
                      <!-- Learning Mode: Show input or completed text -->
                      <div v-if="isLearningMode" class="box-content">
                        <!-- Locked Content (maintains width) -->
                        <div v-show="!isBoxUnlocked(box.id)" class="locked-content">
                          <span class="lock-text">{{ box.text }}</span>
                          <div class="lock-icon-overlay">
                            <svg class="lock-icon" viewBox="0 0 24 24" width="16" height="16">
                              <path fill="currentColor" d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
                            </svg>
                          </div>
                        </div>
                        <!-- Unlocked Content -->
                        <div v-show="isBoxUnlocked(box.id)" class="unlocked-content">
                          <span v-show="!isBoxCompleted(box.id)" class="unlocked-text">{{ box.text }}</span>
                          <input v-show="!isBoxCompleted(box.id)" v-model="userAnswers[box.id]" type="text" class="box-input" :placeholder="getPlaceholderForBox(box.id)" @input="validateAnswer(box.id)" />
                          <div v-show="isBoxCompleted(box.id)" class="completed-answer">{{ userAnswers[box.id] }}</div>
                          <div v-show="isBoxUnlocked(box.id) && !isBoxCompleted(box.id)" class="box-input-overlay"></div>
                        </div>
                      </div>
                      <!-- View Mode: Static Text -->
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
</template>

<!-- Note: The script and style sections would be identical to the current App.vue -->
<!-- For brevity, I'm not copying all 2000+ lines here -->
<!-- This is just the template structure -->
