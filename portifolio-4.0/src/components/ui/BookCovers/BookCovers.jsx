export const AuthorCoverDays = (props) => {
    const days = Array.from({ length: 20 }, (_, index) => ({
        x: 20 + (index % 5) * 15,
        y: 84 + Math.floor(index / 5) * 11,
        marked: index == 12
    }))

    return (
        <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
            <rect width='100' height='139' fill='#d3e6f1' />
            {days.map((day) => (
                <circle
                    key={`${day.x}-${day.y}`}
                    cx={day.x}
                    cy={day.y}
                    r={day.marked ? 5 : 3.4}
                    fill={day.marked ? '#ff9f80' : '#a3c8de'}
                />
            ))}
        </svg>
    )
}

export const AuthorCoverLamp = (props) => (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
        <rect width='100' height='139' fill='#d3e3d2' />
        <circle cx='70' cy='86' r='30' fill='#e6efdf' />
        <circle cx='70' cy='86' r='14' fill='#f6efd9' />
        <rect x='12' y='112' width='56' height='10' rx='1.5' fill='#8fb59a' />
        <rect x='18' y='102' width='46' height='10' rx='1.5' fill='#a9c8b1' />
        <rect x='14' y='92' width='40' height='10' rx='1.5' fill='#f2e9d6' />
        <rect x='0' y='122' width='100' height='17' fill='#bcd4bd' />
    </svg>
)

export const AuthorCoverPath = (props) => (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
        <rect width='100' height='139' fill='#e2daf0' />
        <circle cx='84' cy='30' r='7' fill='#f6f1fb' />
        <path
            d='M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18'
            fill='none'
            stroke='#b4a6d8'
            strokeWidth='8'
            strokeLinecap='round'
        />
        <g fill='#f6f1fb'>
            <circle cx='79' cy='128' r='1.6' />
            <circle cx='65' cy='116' r='1.6' />
            <circle cx='73' cy='100' r='1.6' />
            <circle cx='60' cy='88' r='1.6' />
            <circle cx='42' cy='82' r='1.6' />
        </g>
    </svg>
)

export const AuthorCoverSunrise = (props) => (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
        <rect width='100' height='139' fill='#f8dccb' />
        <circle cx='50' cy='96' r='38' fill='#fbe7da' />
        <path d='M20 96a30 30 0 0 1 60 0Z' fill='#ff9f80' />
        <rect y='96' width='100' height='43' fill='#f3c7ae' />
        <rect x='14' y='104' width='72' height='2.4' rx='1.2' fill='#eab295' />
        <rect x='24' y='112' width='52' height='2.4' rx='1.2' fill='#eab295' />
        <rect x='34' y='120' width='32' height='2.4' rx='1.2' fill='#eab295' />
    </svg>
)