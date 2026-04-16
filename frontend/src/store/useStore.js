import { create } from 'zustand'

const useStore = create((set) => ({
  file:         null,
  previewUrl:   null,
  isAnalyzing:  false,
  result:       null,
  error:        null,
  phase:        'home',   // 'home' | 'upload' | 'loading' | 'result'
  activeTab:    'overview',

  setFile: (file) => set({
    file,
    previewUrl: file ? URL.createObjectURL(file) : null,
    phase: file ? 'upload' : 'home',
    result: null,
    error: null,
  }),
  setAnalyzing: (v) => set({ isAnalyzing: v, phase: v ? 'loading' : 'upload' }),
  setResult:    (r) => set({ result: r, isAnalyzing: false, phase: 'result' }),
  setError:     (e) => set({ error: e, isAnalyzing: false, phase: 'upload' }),
  setActiveTab: (t) => set({ activeTab: t }),
  reset: () => set({ file: null, previewUrl: null, result: null, error: null, phase: 'home', activeTab: 'overview' }),
}))

export default useStore
