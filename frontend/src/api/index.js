import api from './client'

export const getContainers = () => api.get('/containers').then(r => r.data)
export const getServer = () => api.get('/server').then(r => r.data)
export const getHealth = () => api.get('/health').then(r => r.data)
export const getDeployments = () => api.get('/deployments').then(r => r.data)
export const getEnv = () => api.get('/env').then(r => r.data)
export const getStack = () => api.get('/stack').then(r => r.data)
