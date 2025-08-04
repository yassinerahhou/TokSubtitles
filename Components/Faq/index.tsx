"use client";

import { useState } from "react";
import styles from "./faq.module.scss";

const Faq = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index: unknown) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqData = [
    {
      category: "General",
      icon: "❓",
      questions: [
        {
          q: "What is AnimSub?",
          a: "AnimSub is an AI-powered tool that automatically generates accurate subtitles for your short anime episodes and videos in multiple languages.",
        },
        {
          q: "What types of files can I upload?",
          a: "We support MP4, WAV, and many other popular formats.",
        },
        {
          q: "Do I need to sign up to use AnimSub?",
          a: "You can try basic features without signing up. However, upgrading or saving projects may require an account.",
        },
      ],
    },
    {
      category: "Subtitles & Accuracy",
      icon: "🎯",
      questions: [
        {
          q: "How accurate are the subtitles?",
          a: "Our AI provides over 80% accuracy, with the option to edit the SRT file manually if needed.",
        },
        {
          q: "Can I customize subtitles?",
          a: "Yes! You can adjust the font size, choose from various fonts, and change the background color.",
        },
        {
          q: "Are subtitles available in different languages?",
          a: "Absolutely. You can generate subtitles in several languages including English, Arabic, Japanese, French, and more.",
        },
      ],
    },
    {
      category: "Usage & Features",
      icon: "⚡",
      questions: [
        {
          q: "How do I generate subtitles?",
          a: "Just upload your anime episode, choose your subtitle language, and click generate. It's that easy.",
        },
        {
          q: "Can I edit the subtitles after generating them?",
          a: "Yes, we provide an optional downloadable SRT file that you can edit manually.",
        },
        {
          q: "Do you support full-length anime episodes?",
          a: "Currently, we focus on short episodes or clips (up to [X] minutes), but support for longer videos is coming soon.",
        },
      ],
    },
    {
      category: "Pricing & Plans",
      icon: "💎",
      questions: [
        {
          q: "Is AnimSub free to use?",
          a: "There's a free tier with basic features. For high-resolution output and advanced options, you can upgrade.",
        },
        {
          q: "What does the upgrade include?",
          a: "Upgrading gives you access to faster processing, higher subtitle accuracy, more export options, and priority support.",
        },
      ],
    },
    {
      category: "Technical & Support",
      icon: "🛠️",
      questions: [
        {
          q: "My video failed to upload — what should I do?",
          a: "Ensure your file is under the size limit and is in a supported format. If issues persist, contact support.",
        },
        {
          q: "Is my data safe?",
          a: "Yes. We don't store your videos after processing, and all uploads are encrypted.",
        },
        {
          q: "Can I use this for commercial projects?",
          a: "Yes, with a premium plan, you're allowed to use subtitles for monetized or commercial content.",
        },
      ],
    },
  ];

  let itemIndex = 0;

  return (
    <section className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
          <p className={styles.subtitle}>
            Everything you need to know about AnimSub
          </p>
        </div>

        <div className={styles.content}>
          {faqData.map((category, categoryIndex) => (
            <div key={categoryIndex} className={styles.category}>
              <div className={styles.categoryHeader}>
                <span className={styles.categoryIcon}>{category.icon}</span>
                <h3 className={styles.categoryTitle}>{category.category}</h3>
              </div>

              <div className={styles.questions}>
                {category.questions.map((item) => {
                  const currentIndex = itemIndex++;
                  const isOpen = openItems.has(currentIndex);

                  return (
                    <div
                      key={currentIndex}
                      className={`${styles.questionItem} ${
                        isOpen ? styles.open : ""
                      }`}
                    >
                      <button
                        className={styles.questionButton}
                        onClick={() => toggleItem(currentIndex)}
                        aria-expanded={isOpen}
                      >
                        <span className={styles.question}>{item.q}</span>
                        <span className={styles.icon}>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 6L8 10L12 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>

                      <div className={styles.answerWrapper}>
                        <div className={styles.answer}>
                          <p>{item.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <p>Still have questions?</p>
          <a href="/contact" className={styles.contactButton}>
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default Faq;
