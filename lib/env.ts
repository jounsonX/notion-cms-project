const getEnv = (key: string): string => {
  const value = process.env[key]
  if (!value) {
    throw new Error(`환경 변수 ${key}가 설정되지 않았습니다. .env.local 파일을 확인하세요.`)
  }
  return value
}

export const getNotionApiKey = () => getEnv("NOTION_API_KEY")
export const getNotionDatabaseId = () => getEnv("NOTION_DATABASE_ID")
export const getAdminPassword = () => getEnv("ADMIN_PASSWORD")
