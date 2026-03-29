const defaultBaseUrl = 'http://159.75.169.224:1235'

// 用于文章封面/内容里图片的资源域名
export const fileBaseUrl =
  import.meta.env.VITE_FILE_BASE_URL ||
  import.meta.env.VITE_API_TARGET ||
  defaultBaseUrl