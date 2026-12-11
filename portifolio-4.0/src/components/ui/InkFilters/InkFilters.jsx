export const InkFilters = (props) => (
    <svg width='0' height='0' aria-hidden focusable='false' className='absolute' {...props}>
        <filter id='ea-ink-duotone' colorInterpolationFilters='sRGB'>
            <feColorMatrix
                type='matrix'
                values='0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0'
            />
            <feComponentTransfer>
                <feFuncR type='table' tableValues='0.090 0.25 1 0.965' />
                <feFuncG type='table' tableValues='0.078 0.215 0.282 0.957' />
                <feFuncB type='table' tableValues='0.071 0.195 0.161 0.941' />
            </feComponentTransfer>
        </filter>

        <filter id='ea-ink-outline'>
            <feMorphology in='SourceAlpha' operator='erode' radius='2' result='inside' />
            <feComposite in='SourceGraphic' in2='inside' operator='out' />
        </filter>
    </svg>
)

export default InkFilters