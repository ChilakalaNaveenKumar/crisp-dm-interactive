<template>
  <div class="color-switcher">
    <div class="switcher-container">
      <span class="switcher-label">Color Theme:</span>
      <div class="palette-options">
        <button
          v-for="palette in colorPalettes"
          :key="palette.id"
          :class="['palette-btn', { active: currentPalette === palette.id }]"
          :style="{
            background: palette.preview.background,
            border: `2px solid ${palette.preview.border}`,
            color: palette.preview.text
          }"
          @click="switchPalette(palette.id)"
          :title="palette.name"
        >
          <div class="palette-preview">
            <div class="preview-dot" :style="{ background: palette.preview.accent1 }"></div>
            <div class="preview-dot" :style="{ background: palette.preview.accent2 }"></div>
            <div class="preview-dot" :style="{ background: palette.preview.accent3 }"></div>
          </div>
          <span class="palette-name">{{ palette.name }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ColorPaletteSwitcher',
  data() {
    return {
      currentPalette: 'light',
      colorPalettes: [
        {
          id: 'light',
          name: 'Clean',
          preview: {
            background: '#ffffff',
            border: '#e2e8f0',
            text: '#1e293b',
            accent1: '#3b82f6',
            accent2: '#10b981',
            accent3: '#f59e0b'
          },
          colors: {
            bodyBg: '#f8fafc',
            containerBg: '#ffffff',
            headerBg: 'linear-gradient(90deg, #1e293b, #334155)',
            textPrimary: '#1e293b',
            textSecondary: '#64748b',
            borderColor: '#e2e8f0',
            tableBg: '#ffffff',
            tableHeaderBg: '#3b82f6',
            tableRowEven: '#f8fafc'
          }
        },
        {
          id: 'carbon-dark',
          name: 'Carbon',
          preview: {
            background: '#262626',
            border: '#525252',
            text: '#f4f4f4',
            accent1: '#0f62fe',
            accent2: '#42be65',
            accent3: '#ff832b'
          },
          colors: {
            bodyBg: '#161616',
            containerBg: '#262626',
            headerBg: 'linear-gradient(90deg, #393939, #525252)',
            textPrimary: '#f4f4f4',
            textSecondary: '#c6c6c6',
            borderColor: '#525252',
            tableBg: '#393939',
            tableHeaderBg: '#0f62fe',
            tableRowEven: '#2d2d2d'
          }
        },
        {
          id: 'ocean-teal',
          name: 'Ocean',
          preview: {
            background: '#f0fdfa',
            border: '#14b8a6',
            text: '#134e4a',
            accent1: '#14b8a6',
            accent2: '#06b6d4',
            accent3: '#8b5cf6'
          },
          colors: {
            bodyBg: '#ecfdf5',
            containerBg: '#f0fdfa',
            headerBg: 'linear-gradient(90deg, #134e4a, #0f766e)',
            textPrimary: '#134e4a',
            textSecondary: '#047857',
            borderColor: '#a7f3d0',
            tableBg: '#f0fdfa',
            tableHeaderBg: '#14b8a6',
            tableRowEven: '#ecfdf5'
          }
        },
        {
          id: 'github-dark',
          name: 'GitHub',
          preview: {
            background: '#21262d',
            border: '#30363d',
            text: '#e6edf3',
            accent1: '#238636',
            accent2: '#1f6feb',
            accent3: '#da3633'
          },
          colors: {
            bodyBg: '#0d1117',
            containerBg: '#21262d',
            headerBg: 'linear-gradient(90deg, #161b22, #21262d)',
            textPrimary: '#e6edf3',
            textSecondary: '#7d8590',
            borderColor: '#30363d',
            tableBg: '#161b22',
            tableHeaderBg: '#238636',
            tableRowEven: '#0d1117'
          }
        },
        {
          id: 'warm-earth',
          name: 'Earth',
          preview: {
            background: '#fef7ed',
            border: '#fed7aa',
            text: '#9a3412',
            accent1: '#ea580c',
            accent2: '#dc2626',
            accent3: '#059669'
          },
          colors: {
            bodyBg: '#fff7ed',
            containerBg: '#fef7ed',
            headerBg: 'linear-gradient(90deg, #9a3412, #c2410c)',
            textPrimary: '#9a3412',
            textSecondary: '#c2410c',
            borderColor: '#fed7aa',
            tableBg: '#fef7ed',
            tableHeaderBg: '#ea580c',
            tableRowEven: '#fff7ed'
          }
        },
        {
          id: 'future-purple',
          name: 'Future',
          preview: {
            background: '#faf5ff',
            border: '#c4b5fd',
            text: '#581c87',
            accent1: '#8b5cf6',
            accent2: '#06b6d4',
            accent3: '#f59e0b'
          },
          colors: {
            bodyBg: '#f3e8ff',
            containerBg: '#faf5ff',
            headerBg: 'linear-gradient(90deg, #581c87, #7c3aed)',
            textPrimary: '#581c87',
            textSecondary: '#7c3aed',
            borderColor: '#c4b5fd',
            tableBg: '#faf5ff',
            tableHeaderBg: '#8b5cf6',
            tableRowEven: '#f3e8ff'
          }
        }
      ]
    }
  },
  mounted() {
    // Load saved palette from localStorage
    const saved = localStorage.getItem('crisp-dm-palette')
    if (saved && this.colorPalettes.find(p => p.id === saved)) {
      this.currentPalette = saved
      this.applyPalette(saved)
    }
  },
  methods: {
    switchPalette(paletteId) {
      this.currentPalette = paletteId
      this.applyPalette(paletteId)
      localStorage.setItem('crisp-dm-palette', paletteId)
    },

        applyPalette(paletteId) {
      const palette = this.colorPalettes.find(p => p.id === paletteId)
      if (!palette) return

      const root = document.documentElement

      // Apply CSS custom properties
      root.style.setProperty('--body-bg', palette.colors.bodyBg)
      root.style.setProperty('--container-bg', palette.colors.containerBg)
      root.style.setProperty('--header-bg', palette.colors.headerBg)
      root.style.setProperty('--text-primary', palette.colors.textPrimary)
      root.style.setProperty('--text-secondary', palette.colors.textSecondary)
      root.style.setProperty('--border-color', palette.colors.borderColor)
      root.style.setProperty('--table-bg', palette.colors.tableBg)
      root.style.setProperty('--table-header-bg', palette.colors.tableHeaderBg)
      root.style.setProperty('--table-row-even', palette.colors.tableRowEven)

      // Update body background immediately
      document.body.style.background = palette.colors.bodyBg
    }
  }
}
</script>

<style scoped>
.color-switcher {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #e9ecef;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 1200;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.switcher-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.switcher-label {
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
  white-space: nowrap;
}

.palette-options {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.palette-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 70px;
  font-size: 0.75rem;
  font-weight: 500;
}

.palette-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.palette-btn.active {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  font-weight: 600;
}

.palette-preview {
  display: flex;
  gap: 2px;
  margin-bottom: 2px;
}

.preview-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.3);
}

.palette-name {
  font-size: 0.7rem;
  text-align: center;
  line-height: 1;
}

@media (max-width: 768px) {
  .color-switcher {
    padding: 0.75rem 1rem;
  }

  .switcher-container {
    justify-content: center;
  }

  .switcher-label {
    width: 100%;
    text-align: center;
    margin-bottom: 0.5rem;
  }

  .palette-btn {
    min-width: 60px;
    padding: 0.4rem 0.6rem;
  }
}
</style>
