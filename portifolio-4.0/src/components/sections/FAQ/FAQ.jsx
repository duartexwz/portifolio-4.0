import { useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { PlusIcon } from 'lucide-react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import './FAQ.css'

function FAQItem({ item, index, isOpen, onToggle, reduceMotion }) {
  return (
    <m.div
      className={`ea-faq-item ${isOpen ? 'is-open' : ''}`}
      initial={{ opacity: 0, transform: 'translateY(14px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={reveal(reduceMotion, index * 0.05, 0.7)}
    >
      <button
        type="button"
        className="ea-faq-trigger"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        id={`faq-trigger-${index}`}
        onClick={onToggle}
      >
        <span className="ea-faq-question">{item.question}</span>
        <span className="ea-faq-icon" aria-hidden>
          <PlusIcon strokeWidth={1.8} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-trigger-${index}`}
            className="ea-faq-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="ea-faq-answer-wrap">
              <p className="ea-faq-answer">{item.answer}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  )
}

export function FAQ() {
  const { FAQ: faq } = useMayckon()
  const reduceMotion = useReduce()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="faq-title">
      <div className="ea-wrap ea-faq-layout">
        <div className="ea-section-head ea-faq-head">
          <p className="ea-eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title" className="ea-section-title font-ea-display">{faq.title}</h2>
          <p className="ea-section-desc">{faq.description}</p>
        </div>

        <div className="ea-faq-list">
          {faq?.items?.map((item, index) => (
            <FAQItem
              key={item.question}
              item={item}
              index={index}
              isOpen={openIndex === index}
              reduceMotion={reduceMotion}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
