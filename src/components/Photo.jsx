import { useState } from 'react'
import me from '../data/personalInfo'
const srcs = [me.photoLocal, `https://drive.google.com/thumbnail?id=${me.photoDriveId}&sz=w1000`, `https://lh3.googleusercontent.com/d/${me.photoDriveId}=w1000`]
export default function Photo() {
  const [i, setI] = useState(0)
  return <div className="photo">{i < srcs.length
    ? <img src={srcs[i]} alt={`Portrait of ${me.name}`} width="480" height="600" fetchpriority="high" decoding="async" referrerPolicy="no-referrer" onError={() => setI(i + 1)} />
    : <div className="mono" aria-label={me.name}>GM</div>}</div>
}
