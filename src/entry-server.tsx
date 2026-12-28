import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { CONTENT } from './content'

export { LOCALES, PATHS } from './lib/locale'
export { CONTENT }

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  )
}
