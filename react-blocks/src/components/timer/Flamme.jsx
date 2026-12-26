import { memo } from 'react'

// La flamme : trois calques qui ne font que bouger et s'étirer (rien n'est flouté ni mélangé en direct, le téléphone suit).
const Calque = ({ classe, d, id, children }) => (
  <svg className={`bo-calque ${classe}`} viewBox="-40 -110 80 124" aria-hidden="true"><defs>{children}</defs><path d={d} fill={`url(#${id})`} /></svg>
)
export default memo(function Flamme({ état }) { // allumee | soufflee | neuve
  return (
    <div className={`bo-flamme ${état}`} aria-hidden="true">
      <div className="bo-halo" />
      <div className="bo-danse">
        <Calque classe="voile" id="bo-f0" d="M0 9C-27 6-34-20-22-48C-14-68-4-80 3-106C11-80 25-64 29-44C36-18 26 7 0 9Z"><radialGradient id="bo-f0" cx=".5" cy=".62" r=".5"><stop offset="0" stopColor="#ff9a30" stopOpacity=".5" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient></Calque>
        <Calque classe="corps" id="bo-f1" d="M0 6C-21 4-27-18-17-42C-10-59-3-72 3-96C9-72 19-58 23-40C29-17 20 4 0 6Z"><linearGradient id="bo-f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4c7dff" stopOpacity=".7" /><stop offset=".17" stopColor="#ff8a1f" stopOpacity=".95" /><stop offset=".5" stopColor="#ffb52e" /><stop offset="1" stopColor="#ffe9a3" stopOpacity=".9" /></linearGradient></Calque>
        <Calque classe="coeur" id="bo-f2" d="M1 3C-11 1-15-13-9-30C-5-42 0-50 3-66C7-50 13-41 14-28C16-12 11 2 1 3Z"><linearGradient id="bo-f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff9d2e" stopOpacity=".15" /><stop offset=".3" stopColor="#fff0b8" /><stop offset="1" stopColor="#fffdf0" /></linearGradient></Calque>
      </div>
      <svg className="bo-fumee" viewBox="-40 -150 80 160"><path d="M0 0C-9-22 11-38 2-62C-7-84 13-98 4-134" /><path d="M2 0C10-18-8-34 0-54C9-78-9-92-3-118" /></svg>
    </div>
  )
})
