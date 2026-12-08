"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { revealOnView } from "@/components/revealMotion";

const cultureCards = [
  { id: "tri-hita-karana", image: "/images/budayaPage/tri-hita-karana.jpg", sila: "Sila 1, 2, dan 3", title: "Tri Hita Karana", description: "Tiga hubungan yang dijaga agar hidup selaras.", detail: { budaya: "Falsafah hidup Bali tentang keharmonisan hubungan dengan Tuhan (parhyangan), sesama (pawongan), dan alam (palemahan).", nilai: "Ketuhanan, kemanusiaan yang adil dan beradab, serta persatuan Indonesia.", etika: "Berkomunikasi dengan saling menghormati, termasuk menghormati hal yang disakralkan." } },
  { id: "menyama-braya", image: "/images/budayaPage/menyama-braya.jpg", sila: "Sila 1 dan 3", title: "Menyama Braya", description: "Hidup berdampingan sebagai saudara.", detail: { budaya: "Semangat hidup berdampingan sebagai saudara. Warga berbeda agama di Bali terbiasa saling membantu saat hari raya.", nilai: "Persatuan Indonesia dan kebebasan beragama.", etika: "Tidak menyebarkan ujaran kebencian, SARA, dan provokasi di kolom komentar." } },
  { id: "ngayah", image: "/images/budayaPage/ngayah.jpg", sila: "Sila 3 dan 5", title: "Ngayah dan gotong royong", description: "Bekerja tulus untuk kebaikan bersama.", detail: { budaya: "Kerja bakti tulus tanpa pamrih untuk pura, banjar, atau upacara. Warga menyumbang tenaga dan keahlian karena bekerja dianggap bagian dari persembahan (yadnya).", nilai: "Persatuan Indonesia dan keadilan sosial: beban dibagi bersama, hasilnya dinikmati bersama.", etika: "Berbagi informasi yang benar dan bermanfaat, membantu tanpa mencari sorotan, dan tidak menjadikan kegiatan gotong royong sekadar bahan konten." } },
  { id: "paruman-banjar", image: "/images/budayaPage/paruman-banjar.jpg", sila: "Sila 4", title: "Paruman banjar", description: "Keputusan lahir dari musyawarah bersama.", detail: { budaya: "Keputusan banjar diambil lewat rapat bersama (paruman), bukan oleh satu orang.", nilai: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan.", etika: "Berdiskusi dengan sehat, menghargai perbedaan pendapat, dan tidak merundung orang lain." } },
  { id: "subak", image: "/images/budayaPage/subak.jpg", sila: "Sila 4 dan 5", title: "Subak", description: "Air dibagi adil, diatur bersama.", detail: { budaya: "Sistem pengairan sawah tradisional yang diatur bersama oleh para petani dan diakui UNESCO sebagai Warisan Budaya Dunia (2012).", nilai: "Pembagian air yang adil dan keputusan yang diambil bersama.", etika: "Akses informasi dan teknologi perlu adil dan merata agar tidak ada yang tertinggal." } },
  { id: "nyepi", image: "/images/budayaPage/nyepi.jpg", sila: "Sila 1 dan 2", title: "Nyepi", description: "Hening sejenak di tengah dunia yang bising.", detail: { budaya: "Hari raya dengan Catur Brata Penyepian: amati geni, amati karya, amati lelungan, amati lelanguan. Selama Nyepi, layanan internet seluler di Bali juga dimatikan.", nilai: "Ketakwaan dan saling menghormati keyakinan.", etika: "Belajar jeda dari layar dan sadar bahwa tidak semua hal perlu diunggah." } },
] as const;

const silaValues = [
  { title: "Ketuhanan Yang Maha Esa", practice: "Tri Hita Karana dan penghormatan pada hari suci.", digital: "Menghormati keyakinan serta tidak menjadikan ritual sebagai bahan olok-olok." },
  { title: "Kemanusiaan yang Adil dan Beradab", practice: "Menyama Braya dan saling menghargai di lingkungan banjar.", digital: "Menjaga martabat orang lain dan tidak menyebarkan ujaran kebencian." },
  { title: "Persatuan Indonesia", practice: "Ngayah, gotong royong, dan hidup berdampingan.", digital: "Membagikan cerita budaya secara inklusif serta tidak memecah warga dengan informasi SARA." },
  { title: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", practice: "Paruman banjar dan kesepakatan pengelolaan air dalam subak.", digital: "Berdiskusi dengan data, mendengar tanggapan, dan memeriksa informasi sebelum menyimpulkan." },
  { title: "Keadilan Sosial bagi Seluruh Rakyat Indonesia", practice: "Subak mengatur pembagian air dan tanggung jawab antarpetani.", digital: "Mendorong akses informasi dan teknologi yang setara serta mencantumkan sumber karya." },
] as const;

const sharingQuestions = [
  { label: "Pikiran", question: "Apakah niat saya baik?", description: "Mulai dari alasan di balik unggahan.", explanation: "Niat menentukan arah konten. Unggahan yang bertujuan mengenalkan makna tradisi akan terasa berbeda dari unggahan yang hanya mengejar sensasi.", examples: ["Bagikan untuk mengenalkan makna tradisi, bukan mengejek atau mencari sensasi.", "Tanyakan pada diri sendiri apa yang ingin dipelajari orang dari unggahan ini."] },
  { label: "Ucapan", question: "Apakah keterangan saya benar dan sopan?", description: "Keterangan yang akurat menjaga makna budaya.", explanation: "Caption dan judul adalah bagian dari informasi. Nama upacara yang keliru atau judul yang berlebihan dapat menyesatkan dan merendahkan budaya yang dibahas.", examples: ["Periksa nama upacara dan hindari judul yang menyesatkan.", "Gunakan bahasa yang sopan dan rujuk sumber yang bisa dipercaya."] },
  { label: "Perbuatan", question: "Apakah tindakan ini pantas di lokasi tersebut?", description: "Perilaku saat merekam juga ikut dinilai.", explanation: "Tempat suci dan upacara punya aturan. Mengambil gambar tidak boleh mengganggu jalannya upacara atau kekhusyukan orang yang beribadah.", examples: ["Ikuti arahan setempat dan jangan mengganggu jalannya upacara.", "Berpakaian sesuai aturan dan jangan memasuki area yang tidak diperuntukkan bagi pengunjung."] },
  { label: "Izin dan sumber", question: "Apakah saya sudah meminta izin dan memberi kredit?", description: "Hormati orang yang direkam dan pemilik karya.", explanation: "Orang yang terlihat dalam foto atau video berhak diminta persetujuannya, dan pembuat karya berhak disebut namanya.", examples: ["Minta persetujuan orang yang direkam dan cantumkan pemilik foto atau video.", "Tulis sumber informasi di bagian keterangan atau daftar pustaka."] },
] as const;

const sharingDo = [
  "Minta izin sebelum merekam atau mengunggah orang lain.",
  "Cantumkan sumber dan pemilik karya.",
  "Verifikasi informasi tentang adat sebelum membagikannya.",
  "Ceritakan makna budaya dengan konteks yang tepat.",
] as const;

const sharingAvoid = [
  "Merekam ritual sakral tanpa izin.",
  "Mengklaim karya budaya sebagai milik sendiri.",
  "Menjelaskan adat tanpa memeriksa kebenarannya.",
  "Berpose di area suci atau melanggar aturan setempat.",
] as const;

const cultureQuiz = [
  { id: "pura", statement: "Semua orang boleh masuk area utama pura kapan saja.", answer: "mitos", explanation: "Area utama pura memiliki aturan akses. Surat Edaran Gubernur Bali mengatur bahwa wisatawan tidak memasuki area utama dan madya, kecuali untuk bersembahyang dengan ketentuan yang berlaku.", source: "Pemerintah Kabupaten Buleleng", href: "https://buleleng.bulelengkab.go.id/informasi/download/14_surat-edaran-gubernur-bali-nomor-04-tahun-2023-tentang-tatanan-baru-bagi-wisatawan-mancanegara-selama-berada-di-bali.pdf" },
  { id: "ogoh-ogoh", statement: "Ogoh-ogoh hanyalah patung hiasan.", answer: "mitos", explanation: "Ogoh-ogoh menggambarkan Bhuta Kala dan menjadi bagian dari prosesi menjelang Hari Raya Nyepi.", source: "Indonesia Travel", href: "https://www.indonesia.travel/id/en/travel-ideas/culture/informasi-penting-yang-harus-kamu-ketahui-tentang-hari-raya-nyepi-di-bali" },
  { id: "subak", statement: "Subak hanya soal bertani.", answer: "mitos", explanation: "Subak juga merupakan sistem sosial dan keagamaan yang mengatur pengelolaan air secara bersama.", source: "UNESCO World Heritage Centre", href: "https://whc.unesco.org/en/list/01194" },
] as const;

export default function BudayaPageContent() {
  const reduceMotion = useReducedMotion();
  const [selectedCulture, setSelectedCulture] = useState<(typeof cultureCards)[number] | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<(typeof sharingQuestions)[number] | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, "fakta" | "mitos">>({});
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const lastQuestionTrigger = useRef<HTMLButtonElement | null>(null);
  const closeQuestionButton = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedCulture && !selectedQuestion) return;

    const cultureIsOpen = Boolean(selectedCulture);
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCulture(null);
        setSelectedQuestion(null);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    (cultureIsOpen ? closeButton.current : closeQuestionButton.current)?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (cultureIsOpen) lastTrigger.current?.focus();
      else lastQuestionTrigger.current?.focus();
    };
  }, [selectedCulture, selectedQuestion]);

  return (
    <main className="budaya-page">
      <section className="budaya-page-hero" aria-labelledby="budaya-page-title">
        <Image
          alt=""
          className="budaya-page-image"
          fill
          priority
          sizes="(max-width: 1023px) calc(100vw - 32px), calc(100vw - 48px)"
          src="/images/mainBackground2.jpg"
        />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy" {...revealOnView(reduceMotion)}>
          <p className="budaya-page-kicker">Kebudayaan Bali</p>
          <h1 id="budaya-page-title">Budaya Bali</h1>
          <p className="budaya-page-description">Mengenali kearifan Bali membantu kita membawa nilai Pancasila ke dalam cara merawat dan membagikan budaya di ruang digital.</p>
          <Link className="button-gold" href="#jelajahi-budaya">Jelajahi Budaya</Link>
        </motion.div>
      </section>

      <section className="budaya-explore" id="jelajahi-budaya" aria-labelledby="budaya-explore-title">
        <div className="budaya-explore-heading">
          <motion.h2 id="budaya-explore-title" {...revealOnView(reduceMotion, 0.08)}>Ruang budaya</motion.h2>
          <motion.p className="budaya-explore-description" {...revealOnView(reduceMotion, 0.14)}>Konten sakral Bali kadang direkam tanpa izin, budaya diedit dan diklaim tanpa sumber, sementara informasi keliru tentang adat beredar sebagai hoaks. Kearifan lokal Bali punya jawabannya: hidup selaras, saling menghormati, dan bertanggung jawab bersama. Pilih satu kartu untuk membaca maknanya.</motion.p>
        </div>
        <div className="culture-room-grid">
          {cultureCards.map((card, index) => (
            <motion.article key={`culture-${card.id}`} className="culture-room-card" {...revealOnView(reduceMotion, index * 0.04)}>
              <div className="culture-room-cover">
                <Image alt="" className="culture-room-image" fill sizes="(max-width: 600px) 88vw, (max-width: 1023px) 46vw, 27vw" src={card.image} />
                <span className="ethics-sila culture-room-cover-sila">{card.sila}</span>
              </div>
              <div className="culture-room-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button suppressHydrationWarning
                  aria-controls={selectedCulture?.id === card.id ? "culture-detail-dialog" : undefined}
                  aria-expanded={selectedCulture?.id === card.id}
                  className="culture-room-read"
                  onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setSelectedCulture(card);
                  }}
                  type="button"
                >
                  Baca selengkapnya
                  <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="budaya-values" aria-labelledby="budaya-values-title">
        <div className="budaya-values-heading">
          <motion.h2 id="budaya-values-title" {...revealOnView(reduceMotion, 0.08)}>Nilai dalam keseharian</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.14)}>Nilai Pancasila dapat terlihat dalam cara kita menjaga hubungan, berbicara, dan bertindak di ruang digital.</motion.p>
        </div>
        <div className="budaya-values-timeline">
          {silaValues.map((item, index) => (
            <motion.article key={`value-${item.title}`} className={`budaya-value-item${index % 2 ? " is-reversed" : ""}`} {...revealOnView(reduceMotion, index * 0.04)}>
              <span aria-hidden="true" className="budaya-value-marker">{index + 1}</span>
              <div className="budaya-value-card">
                <p className="budaya-value-sila">Sila {index + 1}</p>
                <h3>{item.title}</h3>
                <div className="budaya-value-detail">
                  <h4>Praktik budaya Bali</h4>
                  <p>{item.practice}</p>
                </div>
                <div className="budaya-value-detail">
                  <h4>Sikap di dunia digital</h4>
                  <p>{item.digital}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="budaya-sharing" aria-labelledby="budaya-sharing-title">
        <div className="budaya-sharing-heading">
          <motion.h2 id="budaya-sharing-title" {...revealOnView(reduceMotion, 0.08)}>Sebelum membagikan budaya, tanyakan empat hal</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.14)}>Tri Kaya Parisudha mengajak kita menyelaraskan pikiran, ucapan, dan perbuatan. Dalam berbagi konten, izin dan sumber juga perlu diperiksa.</motion.p>
        </div>
        <div className="budaya-sharing-grid">
          {sharingQuestions.map((item, index) => (
            <motion.article key={`sharing-${item.label}`} className="budaya-sharing-card" {...revealOnView(reduceMotion, index * 0.04)}>
              <div className="budaya-sharing-meta"><span>{String(index + 1).padStart(2, "0")}</span><p>{item.label}</p></div>
              <h3>{item.question}</h3>
              <p>{item.description}</p>
              <button suppressHydrationWarning
                aria-controls={selectedQuestion?.label === item.label ? "sharing-detail-dialog" : undefined}
                aria-expanded={selectedQuestion?.label === item.label}
                className="text-link-button budaya-sharing-open"
                onClick={(event) => {
                  lastQuestionTrigger.current = event.currentTarget;
                  setSelectedQuestion(item);
                }}
                type="button"
              >
                Lihat Penjelasan
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
        <div className="budaya-sharing-guides">
          <motion.article className="budaya-sharing-guide" {...revealOnView(reduceMotion)}>
            <h3>Lakukan</h3>
            <ul>{sharingDo.map((item) => <li key={item}>{item}</li>)}</ul>
          </motion.article>
          <motion.article className="budaya-sharing-guide" {...revealOnView(reduceMotion, 0.08)}>
            <h3>Hindari</h3>
            <ul>{sharingAvoid.map((item) => <li key={item}>{item}</li>)}</ul>
          </motion.article>
        </div>
      </section>
      <section className="budaya-quiz" aria-labelledby="budaya-quiz-title">
        <div className="budaya-quiz-heading">
          <motion.h2 id="budaya-quiz-title" {...revealOnView(reduceMotion, 0.08)}>Fakta atau mitos?</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.14)}>Tebak dulu, lalu lihat penjelasannya.</motion.p>
        </div>
        <div className="budaya-quiz-grid">
          {cultureQuiz.map((item, index) => {
            const answer = quizAnswers[item.id];
            const isCorrect = answer === item.answer;

            return (
              <motion.article key={`quiz-${item.id}`} className="budaya-quiz-card" {...revealOnView(reduceMotion, index * 0.04)}>
                <p className="budaya-quiz-number">{String(index + 1).padStart(2, "0")}</p>
                <h3>“{item.statement}”</h3>
                <div className="budaya-quiz-options" role="radiogroup" aria-label={`Pilih satu jawaban untuk klaim ${index + 1}`}>
                  {(["fakta", "mitos"] as const).map((choice) => (
                    <label
                      className={`budaya-quiz-option${answer === choice ? " is-selected" : ""}`}
                      key={choice}
                    >
                      <input suppressHydrationWarning
                        checked={answer === choice}
                        name={`quiz-${item.id}`}
                        onChange={() => setQuizAnswers((current) => ({ ...current, [item.id]: choice }))}
                        type="radio"
                        value={choice}
                      />
                      <span>{choice === "fakta" ? "Fakta" : "Mitos"}</span>
                    </label>
                  ))}
                </div>
                {answer && <p aria-live="polite" className={`budaya-quiz-feedback${isCorrect ? " is-correct" : ""}`}>{isCorrect ? "Jawaban tepat" : "Belum tepat"}</p>}
                {answer && (
                  <div className="budaya-quiz-explanation">
                    <p>{item.explanation}</p>
                    <a href={item.href} rel="noreferrer" target="_blank">Sumber: {item.source}</a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>
      <section className="budaya-page-hero budaya-closing-hero" aria-labelledby="budaya-closing-title">
        <Image
          alt=""
          className="budaya-page-image"
          fill
          sizes="(max-width: 1023px) calc(100vw - 36px), 1440px"
          src="/images/mainBackground3.jpg"
        />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy budaya-closing-copy" {...revealOnView(reduceMotion)}>
          <h2 id="budaya-closing-title">Menjaga budaya, merawat Pancasila</h2>
          <p className="budaya-page-description">Mari berbagi budaya dengan izin, konteks, dan sumber yang jelas, lalu membawa sikap saling menghormati ke ruang digital.</p>
          <Link className="button-gold" href="/etika">Pelajari Etika</Link>
        </motion.div>
      </section>
      <AnimatePresence initial={false}>
        {selectedCulture && (
          <motion.div
            animate={{ opacity: 1 }}
            className="culture-modal-backdrop"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSelectedCulture(null)}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <motion.section
              animate={{ opacity: 1, y: 0, scale: 1 }}
              aria-labelledby="culture-detail-title"
              aria-modal="true"
              className="culture-detail-dialog"
              exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
              id="culture-detail-dialog"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="culture-detail-header">
                <div>
                  <p className="eyebrow">{selectedCulture.sila}</p>
                  <h2 id="culture-detail-title">{selectedCulture.title}</h2>
                </div>
                <button suppressHydrationWarning aria-label="Tutup penjelasan" className="culture-detail-close" onClick={() => setSelectedCulture(null)} ref={closeButton} type="button">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="culture-detail-sections">
                <section><h3>Budaya</h3><p>{selectedCulture.detail.budaya}</p></section>
                <section><h3>Nilai Pancasila</h3><p>{selectedCulture.detail.nilai}</p></section>
                <section><h3>Etika digital</h3><p>{selectedCulture.detail.etika}</p></section>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {selectedQuestion && (
          <motion.div
            animate={{ opacity: 1 }}
            className="culture-modal-backdrop"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSelectedQuestion(null)}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <motion.section
              animate={{ opacity: 1, y: 0, scale: 1 }}
              aria-labelledby="sharing-detail-title"
              aria-modal="true"
              className="culture-detail-dialog"
              exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
              id="sharing-detail-dialog"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="culture-detail-header">
                <div>
                  <p className="eyebrow">{String(sharingQuestions.indexOf(selectedQuestion) + 1).padStart(2, "0")} · {selectedQuestion.label}</p>
                  <h2 id="sharing-detail-title">{selectedQuestion.label}</h2>
                </div>
                <button suppressHydrationWarning aria-label="Tutup penjelasan" className="culture-detail-close" onClick={() => setSelectedQuestion(null)} ref={closeQuestionButton} type="button">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="culture-detail-sections">
                <section>
                  <h3>Penjelasan</h3>
                  <p>{selectedQuestion.explanation}</p>
                </section>
                <section>
                  <h3>Contoh tindakan</h3>
                  <ul>{selectedQuestion.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                </section>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
