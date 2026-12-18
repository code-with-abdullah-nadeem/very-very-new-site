import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { FAQ_ITEMS, SITE } from '../config/site';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container faq-layout">
        <div>
          <span className="section-eyebrow">Common Questions</span>
          <h2 className="section-title">Clear Answers Before You Order</h2>
          <p className="section-subtitle">
            Honest details on how our independent consultation desk works, equipment choices,
            bundling, and activation timelines.
          </p>

          <div className="faq-aside-box">
            <p>
              Have a specific building setup, HOA wiring rule, or moving date in mind? Call our desk
              and ask directly.
            </p>
            <a className="btn btn-pine btn-sm mono" href={SITE.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={19} className="faq-chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={`faq-panel-${idx}`} className="faq-answer">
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
