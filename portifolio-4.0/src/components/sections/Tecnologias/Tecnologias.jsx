import { TECNOLOGIAS, TECNOLOGIAS_SECTION } from '../../../data/tecnologiasData'
import { TecnologiasHeader } from './TecnologiasHeader'
import { TecnologiasCircularRoll } from './TecnologiasCircularRoll'
import './Tecnologias.css'

export function Tecnologias() {
  return (
    <section
      id="tecnologias"
      className="tecnologias-section bg-ea-page text-ea-ink flex w-full flex-col items-start"
      aria-labelledby="tecnologias-title"
    >
      <TecnologiasHeader
        eyebrow={TECNOLOGIAS_SECTION.eyebrow}
        title={TECNOLOGIAS_SECTION.title}
        description={TECNOLOGIAS_SECTION.description}
      />
      <TecnologiasCircularRoll
        items={TECNOLOGIAS}
        className="tecnologias-roll-theme"
        sectionHeight={100}
        leftRadiusX={500}
        leftRadiusY={500}
        rightRadiusX={500}
        rightRadiusY={500}
        imageCardWidth={210}
        imageCardHeight={210}
        columnSpreadVw={5}
        columnOffsetPx={480}
      />
    </section>
  )
}