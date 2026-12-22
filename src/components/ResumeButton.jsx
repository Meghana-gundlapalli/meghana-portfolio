import { useEffect, useState } from 'react'
import me from '../data/personalInfo'
const drive = `https://drive.google.com/uc?export=download&id=${me.resumeDriveId}`
export default function ResumeButton({ className = 'btn ghost' }) {
  const [local, setLocal] = useState(false)
  useEffect(() => {
    fetch(me.resumeLocal, { method: 'HEAD' }).then(r => setLocal(r.ok && (r.headers.get('content-type') || '').includes('pdf'))).catch(() => {})
  }, [])
  return local
    ? <a className={className} href={me.resumeLocal} download="Meghana_Gundlapalli_Resume.pdf">Download Resume</a>
    : <a className={className} href={drive} target="_blank" rel="noopener noreferrer">Download Resume</a>
}
