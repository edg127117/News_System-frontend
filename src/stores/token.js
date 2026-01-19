import {defineStore} from "pinia";
import {ref} from "vue";

export const useTokenStore = defineStore('token',
  () => {
    // 从 localStorage 初始化
    const token = ref(localStorage.getItem('token') || '')
    
    const setToken = (newToken) => {
      token.value = newToken
      // 关键：保存到 localStorage
      localStorage.setItem('token', newToken)
    }
    
    const removeToken = () => {
      token.value = ''
      // 关键：从 localStorage 移除
      localStorage.removeItem('token')
    }
    
    // 添加一个同步方法
    const syncFromLocalStorage = () => {
      const storedToken = localStorage.getItem('token')
      if (storedToken && storedToken !== token.value) {
        token.value = storedToken
      }
    }
    
    return {
      token, 
      setToken, 
      removeToken,
      syncFromLocalStorage
    }
  },
  {
    persist: true
  }
)