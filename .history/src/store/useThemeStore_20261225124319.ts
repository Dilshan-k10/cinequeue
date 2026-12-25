import { create } from 'zustand';


export type Theme = 'light' | 'dark';

const useThemeStore = create<{s