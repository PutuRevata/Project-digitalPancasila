"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { revealOnView } from "@/components/revealMotion";

type Classification = "hoaks" | "fakta";

const checkingSteps = [
  {
    number: "01",
    title: "Baca sampai habis",
    description: "Jangan berhenti di judulnya. Judul sering dibuat heboh supaya orang cepat percaya dan ikut membagikan.",
  },
  {
    number: "02",
    title: "Cek siapa yang bilang",
    description: "Siapa penulisnya? Apakah ada lembaga atau media yang jelas? Kabar tanpa sumber layak diragukan.",
  },
  {
    number: "03",
    title: "Lihat tanggalnya",
    description: "Banyak hoaks memakai kejadian lama yang dibilang baru terjadi. Pastikan kapan kejadiannya.",
  },
  {
    number: "04",
    title: "Cari kabar yang sama",
    description: "Coba cari di media terpercaya atau situs cek fakta. Kalau tidak ada yang memberitakan, jangan buru-buru percaya.",
  },
] as const;

const sampleClaims = [
  {
    id: "video-lama",
    label: "Video lama",
    statement: "Gempa besar dan tsunami baru saja melanda Bali pada 14 Juli 2026.",
    answer: "hoaks" as const,
    explanation: "BMKG Bali hanya mencatat dua gempa kecil pada 14 Juli 2026, di Kuta Selatan (magnitudo 2,5) dan Gianyar (magnitudo 2,1). Keduanya tidak memicu tsunami. Video yang beredar memakai rekaman lama dari kejadian di Medan (2025) dan Nusa Penida (2022).",
    source: "INP Polri, 21 Juli 2026",
    href: "https://inp.polri.go.id/artikel/video-claims-of-earthquake-and-tsunami-in-bali-is-fake",
  },
  {
    id: "memancing-panik",
    label: "Memancing panik",
    statement: "Internet di seluruh Indonesia akan dimatikan selama tiga hari, 25 sampai 27 September 2026, karena gangguan satelit.",
    answer: "hoaks" as const,
    explanation: "Pesan ini memakai tanggal dan alasan yang terdengar meyakinkan, tetapi tidak menyertakan pengumuman resmi. Periksa kanal pemerintah dan penyedia layanan sebelum meneruskannya.",
    source: "Viva, 25 September 2026",
    href: "https://gadget.viva.co.id/gadget/52496-heboh-isu-pemadaman-internet-nasional-komdigi-hoaks",
  },
  {
    id: "tanpa-sumber",
    label: "Tanpa sumber",
    statement: "Ditjen Bimas Hindu Kemenag meresmikan program bantuan pasraman dan pembangunan pura. Umat Hindu bisa mendaftar dengan KTP asli dan buku rekening.",
    answer: "hoaks" as const,
    explanation: "Klaim pada kartu tidak menyertakan tautan pengumuman resmi. Jangan mengirim identitas atau data rekening sebelum memastikan programnya melalui kanal resmi Ditjen Bimas Hindu Kemenag.",
    source: "Antara, 31 Oktober 2026",
    href: "https://www.antaranews.com/berita/5822963/hoaks-kemenag-resmikan-program-bantuan-pasraman-dan-pembangunan-pura",
  },
  {
    id: "nyepi",
    label: "Ternyata benar",
    statement: "Saat Hari Raya Nyepi, layanan data seluler di Bali dimatikan selama 24 jam.",
    answer: "fakta" as const,
    explanation: "Layanan data seluler di Bali dihentikan selama Hari Raya Nyepi. Periksa pengumuman resmi setempat untuk mengetahui jadwal dan cakupan pelaksanaannya.",
    source: "CNBC Indonesia, 18 Maret 2026",
    href: "https://www.cnbcindonesia.com/tech/20260318192749-37-720163/pemerintah-imbau-provider-matikan-internet-24-jam-saat-nyepi-di-bali",
  },
] as const;

const quizQuestions = [
  {
    prompt: "Sebuah pesan berantai bertuliskan 'SEBARKAN SEKARANG! Jangan sampai terlambat!' tanpa menyebut sumber. Apa tanda yang paling patut dicurigai?",
    options: [
      "Pesannya dikirim oleh teman dekat",
      "Pesannya memuat beberapa emoji",
      "Pesannya ditulis dalam bahasa Indonesia",
      "Desakan untuk segera menyebarkan tanpa sumber yang jelas",
    ],
    answer: 3,
    explanation: "Ajakan mendesak tanpa sumber yang jelas adalah alasan untuk berhenti dan memeriksa isi pesan sebelum membagikannya.",
  },
  {
    prompt: "Judul unggahan terdengar heboh, tetapi isi beritanya tidak menjelaskan sumber klaim. Apa langkah berikutnya?",
    options: [
      "Bagikan judulnya agar orang lain ikut mencari tahu",
      "Baca isi lengkap dan cari sumber informasi yang disebutkan",
      "Percaya jika unggahan itu sudah banyak disukai",
      "Simpan judulnya sebagai fakta",
    ],
    answer: 1,
    explanation: "Baca isi lengkapnya dan telusuri sumber yang dapat diperiksa. Jumlah suka tidak membuktikan kebenaran sebuah kabar.",
  },
  {
    prompt: "Sebuah video lama dibagikan dengan keterangan bahwa peristiwanya baru terjadi. Bagaimana cara memeriksanya?",
    options: [
      "Lihat tanggal unggahan saja",
      "Tanyakan kepada pengirim apakah video itu benar",
      "Telusuri tanggal dan asal rekaman, termasuk dengan pencarian gambar balik",
      "Bagikan ke grup lain untuk meminta pendapat",
    ],
    answer: 2,
    explanation: "Periksa konteks dan asal rekaman. Pencarian gambar balik dapat membantu menemukan kemunculan video sebelumnya.",
  },
  {
    prompt: "Pesan mengatasnamakan lembaga pemerintah dan meminta KTP serta data rekening untuk mendaftar bantuan. Apa yang sebaiknya dilakukan?",
    options: [
      "Kirim data agar tidak terlambat mendaftar",
      "Teruskan pesan ke teman dan keluarga",
      "Periksa pengumuman di kanal resmi lembaga sebelum memberi data",
      "Percaya karena nama lembaganya dicantumkan",
    ],
    answer: 2,
    explanation: "Pastikan program benar-benar diumumkan melalui kanal resmi. Jangan kirim data pribadi berdasarkan pesan yang belum terverifikasi.",
  },
  {
    prompt: "Kamu menemukan satu sumber tepercaya yang membahas sebuah kabar. Apa yang paling baik dilakukan sebelum membagikannya?",
    options: [
      "Periksa konteks dan bandingkan dengan sumber tepercaya lainnya",
      "Bagikan hanya bagian yang paling mengejutkan",
      "Hapus tanggal agar kabar tetap relevan",
      "Tambahkan judul yang lebih menarik",
    ],
    answer: 0,
    explanation: "Periksa konteks dan bandingkan keterangan dari sumber lain. Jika masih ragu, tunda membagikannya.",
  },
] as const;

export default function CekFaktaPageContent() {
  const reduceMotion = useReducedMotion();
  const [claimAnswers, setClaimAnswers] = useState<Record<string, Classification>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerChecked, setAnswerChecked] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const question = quizQuestions[questionIndex];
  const correctAnswer = selectedOption === question.answer;

  const advanceQuiz = () => {
    const nextScore = quizScore + (correctAnswer ? 1 : 0);
    setQuizScore(nextScore);
    if (questionIndex === quizQuestions.length - 1) {
      setQuizFinished(true);
      return;
    }
    setQuestionIndex((index) => index + 1);
    setSelectedOption(null);
    setAnswerChecked(false);
  };

  const restartQuiz = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setAnswerChecked(false);
    setQuizFinished(false);
    setQuizScore(0);
  };

  return (
    <main className="cekfakta-page">
      <section className="budaya-page-hero cekfakta-hero" aria-labelledby="cekfakta-title">
        <Image
          alt=""
          className="budaya-page-image"
          fill
          priority
          sizes="(max-width: 1023px) calc(100vw - 36px), 1440px"
          src="/images/mainBackground2.jpg"
        />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy" {...revealOnView(Boolean(reduceMotion))}>
          <p className="budaya-page-kicker">Periksa dulu, bagikan kemudian</p>
          <h1 id="cekfakta-title">Hoaks atau Bukan?</h1>
          <p className="budaya-page-description">Baca klaimnya, tebak jawabannya, lalu lihat faktanya. Gampang, dan kamu jadi lebih paham ciri-ciri kabar hoaks.</p>
          <Link className="button-gold" href="#cara-mengecek">Coba Sekarang</Link>
        </motion.div>
      </section>

      <section className="cekfakta-section cekfakta-guides" id="cara-mengecek" aria-labelledby="cekfakta-guides-title">
        <div className="cekfakta-heading">
          <motion.h2 id="cekfakta-guides-title" {...revealOnView(Boolean(reduceMotion), 0.06)}>Empat Cara Mudah Mengecek Kabar</motion.h2>
          <motion.p {...revealOnView(Boolean(reduceMotion), 0.12)}>Tidak perlu alat canggih. Empat kebiasaan ini bisa kamu lakukan dalam hitungan detik, langsung dari ponsel.</motion.p>
        </div>
        <div className="cekfakta-steps-grid">
          {checkingSteps.map((step, index) => (
            <motion.article key={`cekfakta-step-${step.number}`} className="cekfakta-step" {...revealOnView(Boolean(reduceMotion), index * 0.05)}>
              <span className="cekfakta-step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="cekfakta-section cekfakta-practice" aria-labelledby="cekfakta-practice-title">
        <div className="cekfakta-heading">
          <motion.h2 id="cekfakta-practice-title" {...revealOnView(Boolean(reduceMotion), 0.06)}>Hoaks atau Fakta?</motion.h2>
          <motion.p {...revealOnView(Boolean(reduceMotion), 0.12)}>Baca klaimnya, pilih jawabanmu, lalu lihat penjelasannya.</motion.p>
        </div>
        <div className="cekfakta-claims-grid">
          {sampleClaims.map((claim, index) => {
            const answer = claimAnswers[claim.id];
            const isCorrect = answer === claim.answer;
            return (
              <motion.article key={`cekfakta-claim-${claim.id}`} className="cekfakta-claim-card" {...revealOnView(Boolean(reduceMotion), index * 0.04)}>
                <p className="cekfakta-claim-label">{claim.label}</p>
                <blockquote>{claim.statement}</blockquote>
                <p className="cekfakta-claim-question">Menurutmu, klaim ini...</p>
                <div className="cekfakta-claim-options" role="group" aria-label={`Pilih Hoaks atau Fakta untuk klaim ${index + 1}`}>
                  {(["hoaks", "fakta"] as const).map((choice) => (
                    <button suppressHydrationWarning
                      aria-pressed={answer === choice}
                      className={`cekfakta-choice${answer === choice ? " is-selected" : ""}`}
                      key={choice}
                      onClick={() => setClaimAnswers((current) => ({ ...current, [claim.id]: choice }))}
                      type="button"
                    >
                      {choice === "hoaks" ? "Hoaks" : "Fakta"}
                    </button>
                  ))}
                </div>
                {answer && (
                  <div aria-live="polite" className={`cekfakta-claim-feedback${isCorrect ? " is-correct" : ""}`}>
                    <p className="cekfakta-verdict">{claim.answer === "hoaks" ? "Hoaks" : "Fakta"} · {isCorrect ? "Tebakanmu tepat" : "Tebakanmu keliru"}</p>
                    <p>{claim.explanation}</p>
                    {"href" in claim && <a href={claim.href} rel="noopener noreferrer" target="_blank">Sumber: {claim.source}</a>}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="cekfakta-section cekfakta-quiz" id="kuis" aria-labelledby="cekfakta-quiz-title">
        <div className="cekfakta-heading">
          <motion.h2 id="cekfakta-quiz-title" {...revealOnView(Boolean(reduceMotion), 0.06)}>Kuis Cepat: Seberapa Jeli Kamu?</motion.h2>
          <motion.p {...revealOnView(Boolean(reduceMotion), 0.12)}>Pilih jawaban yang menurutmu paling tepat. Setelah itu kamu akan melihat penjelasannya.</motion.p>
        </div>
        <motion.div className="cekfakta-quiz-card" {...revealOnView(Boolean(reduceMotion), 0.14)}>
          {!quizFinished ? (
            <>
              <div className="cekfakta-progress-heading">
                <span>Soal {questionIndex + 1} dari {quizQuestions.length}</span>
                <span>{Math.round(((questionIndex + 1) / quizQuestions.length) * 100)}%</span>
              </div>
              <div aria-hidden="true" className="cekfakta-progress-track"><span style={{ width: `${((questionIndex + 1) / quizQuestions.length) * 100}%` }} /></div>
              <h3 className="cekfakta-question">{question.prompt}</h3>
              <div className="cekfakta-answer-options" role="radiogroup" aria-label="Pilihan jawaban">
                {question.options.map((option, index) => (
                  <label className={`cekfakta-answer-option${selectedOption === index ? " is-selected" : ""}`} key={option}>
                    <input suppressHydrationWarning
                      checked={selectedOption === index}
                      disabled={answerChecked}
                      name={`cekfakta-question-${questionIndex}`}
                      onChange={() => setSelectedOption(index)}
                      type="radio"
                      value={index}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {answerChecked && (
                <div aria-live="polite" className={`cekfakta-quiz-feedback${correctAnswer ? " is-correct" : ""}`}>
                  <strong>{correctAnswer ? "Jawaban tepat." : "Belum tepat."}</strong> {question.explanation}
                </div>
              )}
              <div className="cekfakta-quiz-actions">
                {answerChecked ? (
                  <button suppressHydrationWarning className="button-gold" onClick={advanceQuiz} type="button">
                    {questionIndex === quizQuestions.length - 1 ? "Lihat hasil" : "Soal berikutnya"}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button suppressHydrationWarning className="button-gold" disabled={selectedOption === null} onClick={() => setAnswerChecked(true)} type="button">Periksa Jawaban</button>
                )}
              </div>
            </>
          ) : (
            <div className="cekfakta-quiz-complete" aria-live="polite">
              <h3>Kuis selesai! Skormu {quizScore} dari {quizQuestions.length}.</h3>
              <p>{quizScore === quizQuestions.length ? "Mantap, kamu jeli memeriksa informasi." : "Terus biasakan memeriksa sumber, konteks, dan tanda-tanda pesan sebelum membagikannya."}</p>
              <button suppressHydrationWarning className="text-link-button" onClick={restartQuiz} type="button">Ulangi kuis</button>
            </div>
          )}
        </motion.div>
      </section>

      <section className="budaya-page-hero budaya-closing-hero cekfakta-closing" aria-labelledby="cekfakta-closing-title">
        <Image
          alt=""
          className="budaya-page-image"
          fill
          sizes="(max-width: 1023px) calc(100vw - 36px), 1440px"
          src="/images/mainBackground3.jpg"
        />
        <div className="budaya-page-shade" aria-hidden="true" />
        <motion.div className="budaya-page-copy budaya-closing-copy" {...revealOnView(Boolean(reduceMotion))}>
          <h2 id="cekfakta-closing-title">Sudah Tahu Caranya. Sekarang Berjanji.</h2>
          <p className="budaya-page-description">Memeriksa sebelum membagikan baru berarti bila menjadi kebiasaan. Tuliskan komitmenmu dan bagikan kartunya.</p>
          <Link className="button-gold" href="/komitmen">Lanjut ke Komitmen <ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>
      </section>
    </main>
  );
}
