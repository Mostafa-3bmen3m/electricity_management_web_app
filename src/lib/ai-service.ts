import axios from 'axios'

const API_KEY: string = import.meta.env.VITE_API_KEY
const API_URL = '/ai-api/proxy/v1/chat/completions'

export const fetchAIRecommendations = async (usageData: any[]) => {
  const prompt = `
    Analyze the following electricity usage data from a school:
    ${JSON.stringify(usageData)}

    Based on this data (usage in Watts over time), please provide:
    1. A brief analysis of the current consumption pattern.
    2. 3-5 specific, actionable recommendations to reduce electricity usage.
    3. An estimate of potential savings if recommendations are followed.

    Formate your response in clean markdown with clear headings. Keep the tone professional but encouraging.
  `

  try {
    const response = await axios.post(
      API_URL,
      {
        model: 'google/gemini-3-flash-preview',
        messages: [
          { role: 'system', content: 'You are an energy efficiency expert specialized in school facilities.' },
          { role: 'user', content: prompt }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`
        }
      }
    )

    return response.data.choices[0].message.content
  } catch (error) {
    console.error('AI Service Error:', error)
    throw new Error('Failed to get recommendations from AI.')
  }
}
