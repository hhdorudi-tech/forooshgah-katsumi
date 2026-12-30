import React from 'react'

const loading = () => {
  return (
    <div dir="rtl" className="space-y-6 animate-pulse">
      <div className="h-12 w-64 rounded-lg bg-muted" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-32 rounded-xl border bg-card"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="h-80 rounded-xl border bg-card xl:col-span-2" />
        <div className="h-80 rounded-xl border bg-card" />
      </div>

      <div className="h-72 rounded-xl border bg-card" />
    </div>
  )
}

export default loading
