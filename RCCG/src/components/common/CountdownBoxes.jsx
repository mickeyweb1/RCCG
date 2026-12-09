export default function CountdownBoxes({ total }) {
  const parts = [
    ['Days', Math.floor(total / 86400)],
    ['Hours', Math.floor((total % 86400) / 3600)],
    ['Min', Math.floor((total % 3600) / 60)],
    ['Sec', total % 60],
  ]

  return (
    <div className="countdown" role="timer">
      {parts.map(([label, value]) => (
        <div className="countdown-box" key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
