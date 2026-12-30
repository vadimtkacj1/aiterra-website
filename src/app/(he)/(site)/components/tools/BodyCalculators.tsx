'use client'

import { useId, useState, type ReactNode } from 'react'
import { parseNumber } from '@/lib/bmi'
import { Field } from './FunTiles'
import ui from './toolUi.module.css'
import fun from './FunTool.module.css'
import styles from './BmiCalculator.module.css'

export function useNumber(min: number, max: number) {
  const [text, setText] = useState('')
  const parsed = parseNumber(text)
  const value = parsed !== null && parsed >= min && parsed <= max ? parsed : null
  return { text, setText, value, min, max }
}

export function NumberField({ label, field }: { label: string; field: ReturnType<typeof useNumber> }) {
  const id = useId()
  const hintId = useId()
  return (
    <Field id={id} label={label} hintId={hintId} hint={`בין ${field.min.toLocaleString('he-IL')} ל-${field.max.toLocaleString('he-IL')}.`}>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        className={`${ui.input} ${ui.ltr}`}
        aria-describedby={hintId}
        value={field.text}
        onChange={(event) => field.setText(event.target.value)}
      />
    </Field>
  )
}

export function Shell({
  name,
  inputs,
  prompt,
  note,
  children,
}: {
  name: string
  inputs: ReactNode
  prompt: string
  note: string
  children: ReactNode
}) {
  return (
    <section className={ui.tool} aria-label={name}>
      <div className={ui.inner}>
        <form className={ui.form} onSubmit={(event) => event.preventDefault()}>
          {inputs}
        </form>
        <div className={ui.output}>
          <h2 className={ui.outputTitle}>התוצאה</h2>
          {children ?? <p className={fun.panel}>{prompt}</p>}
          <p className={`${ui.note} ${fun.flush} ${styles.disclaimer}`}>{note}</p>
        </div>
      </div>
    </section>
  )
}

export function Metric({ label, value, unit, meta }: { label: string; value: string; unit: string; meta?: string }) {
  return (
    <div className={fun.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>
        <span className={styles.number} dir="ltr">
          {value}
        </span>
        <span>{unit}</span>
      </p>
      {meta ? <p className={styles.meta}>{meta}</p> : null}
    </div>
  )
}

export function Rows({ label, rows }: { label: string; rows: [string, string][] }) {
  return (
    <ul className={styles.scale} aria-label={label}>
      {rows.map(([title, value]) => (
        <li key={title} className={styles.scaleRow}>
          <span>{title}</span>
          <span className={styles.range} dir="ltr">
            {value}
          </span>
        </li>
      ))}
    </ul>
  )
}
