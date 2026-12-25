import { create } from 'zustand'
import type { AuthSession, LoginCredentials, AuthToken } from '../types/auth'
import { isTokenValid, login } from '../services/authService'
import { useToastStore } from './useToastStore'

const STORAGE_KEY = 'cinequeue-auth';