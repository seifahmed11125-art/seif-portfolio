export default function Arrow({ direction = 'right', thin = false }: {
  direction?: 'left' | 'right' | 'down'
  thin?: boolean
}) {
  const angle = { left: 180, right: 0, down: 90 }[direction]
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth={thin ? 2.6 : 4.3}>
      <path transform={`rotate(${angle} 12 12)`} d="M4 12H20M13 5L20 12L13 19" />
      {direction === 'down' && <path className="replay-arrow" strokeWidth="3.2" d="M4 4V11H11M4 11A8 8 0 1 1 6 18" />}
    </svg>
  )
}
