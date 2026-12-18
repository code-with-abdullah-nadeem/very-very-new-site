import { useState } from 'react';
import { Minus, Phone, Plus } from 'lucide-react';
import { FAQ_ITEMS, SITE } from '../config/site';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section section-white">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">Homeowner Q&amp;A Ledger</span>
            <h2 className="section-title">Straight Answers Before You Place an Order</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
            <p className="section-desc">
              Details on how {SITE.domain} works independently, equipment ownership, bundle math,
              and activation windows.
            </p>
            <a className="btn btn-obsidian btn-sm mono" href={SITE.phoneHref}>
              <Phone size={14} aria-hidden="true" />
              <span>Ask Directly: {SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="faq-ledger">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-row ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={`faq-body-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="faq-idx">0{idx + 1}</span>
                  <span className="faq-q">{item.question}</span>
                  <span className="faq-sign" aria-hidden="true">
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>
                {isOpen && (
                  <div id={`faq-body-${idx}`} className="faq-body">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
