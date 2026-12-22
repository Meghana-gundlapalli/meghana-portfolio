import { useState, memo } from 'react'
import { useNearViewport } from '../hooks'
// Fallback chain: Drive thumbnail image -> Drive embedded preview -> labelled tile. Loads only near the viewport.
function Preview({ url, title }) {
  const id = url.match(/\/d\/([^/]+)/)?.[1]
  const [mode, setMode] = useState(id ? 'img' : 'tile')
  const [ref, near] = useNearViewport()
  return <div className="preview" ref={ref}>
    {near && mode === 'img' && <img src={`https://drive.google.com/thumbnail?id=${id}&sz=w800`} alt={`${title} preview`} width="800" height="600" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setMode('frame')} />}
    {near && mode === 'frame' && <iframe src={`https://drive.google.com/file/d/${id}/preview`} title={`${title} preview`} loading="lazy" />}
    {(!near || mode === 'tile') && <div className="tile"><strong>{title}</strong></div>}
  </div>
}
export default memo(Preview)
