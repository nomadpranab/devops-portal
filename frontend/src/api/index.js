import api from './client'

export const getContainers = () => api.get('/api/containers').then(r => r.data)
export const getServer = () => api.get('/api/server').then(r => r.data)
export const getHealth = () => api.get('/api/health').then(r => r.data)
export const getDeployments = () => api.get('/api/deployments').then(r => r.data)
export const getEnv = () => api.get('/api/env').then(r => r.data)
export const getStack = () => api.get('/api/stack').then(r => r.data)
