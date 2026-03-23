import { useEffect } from 'react'
import axios from 'axios'
import { useElectricityStore } from '../lib/electricity-store'

const FIREBASE_URL = import.meta.env.VITE_FIREBASE_URL

export const useElectricityData = () => {
  const setUsage = useElectricityStore((state) => state.setUsage)
  const addHistoryPoint = useElectricityStore((state) => state.addHistoryPoint)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${FIREBASE_URL}electricity_usage.json`)
        if (response.data) {
          setUsage(response.data)
          
          const now = new Date()
          const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`
          addHistoryPoint(timeString, response.data.usage)
        }
      } catch (error) {
        console.error('Error fetching electricity data:', error)
      }
    }

    // Initial fetch
    fetchData()

    // Poll every 5 seconds
    const interval = setInterval(fetchData, 5000)

    return () => clearInterval(interval)
  }, [setUsage, addHistoryPoint])
}
