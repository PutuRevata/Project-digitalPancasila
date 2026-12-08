"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { revealOnView } from "@/components/revealMotion";

const commitments = [
  "Saya akan memeriksa sumber sebelum membagikan.",
  "Saya akan menulis komentar yang menghargai, bukan merendahkan.",
  "Saya akan meminta izin sebelum membagikan data atau foto orang lain.",
  "Saya akan mencantumkan sumber karya yang saya pakai.",
] as const;

function drawWrappedText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const nextLine = line ? `${line} ${word}` : word;
    if (context.measureText(nextLine).width > maxWidth && line) {
      context.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = nextLine;
    }
  }
  if (line) context.fillText(line, x, y);
  return y + lineHeight;
}

export default function CommitmentSection({ page = false }: { page?: boolean }) {
  const [commitment, setCommitment] = useState<string>(commitments[0]);
  const [name, setName] = useState("");
  const [downloaded, setDownloaded] = useState(false);
  const [feedback, setFeedback] = useState("");
  const reduceMotion = Boolean(useReducedMotion());

  const createCardBlob = async () => {
    if (!name.trim()) return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext("2d");
    if (!context) return null;

    context.fillStyle = "#fbf9f5";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#e8e2d6";
    context.lineWidth = 3;
    context.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    const logo = new window.Image();
    logo.src = "/images/logo-mark.png";
    try {
      await logo.decode();
      context.drawImage(logo, 450, 90, 180, 133);
    } catch {
      context.fillStyle = "#a8841a";
      context.font = "600 26px Arial, sans-serif";
      context.textAlign = "center";
      context.fillText("PANCASILA DALAM BUDAYA", 540, 145);
    }

    context.textAlign = "center";
    context.fillStyle = "#1c1917";
    context.font = "500 62px Georgia, serif";
    let y = drawWrappedText(context, "Saya berkomitmen bijak bermedia.", 540, 425, 820, 78);
    context.strokeStyle = "#c9a227";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(480, y + 12);
    context.lineTo(600, y + 12);
    context.stroke();

    context.fillStyle = "#514c45";
    context.font = "400 34px Arial, sans-serif";
    y = drawWrappedText(context, commitment, 540, y + 88, 820, 52);
    context.fillStyle = "#1c1917";
    context.font = "600 32px Arial, sans-serif";
    context.fillText(name.trim(), 540, 1120);
    context.fillStyle = "#6b6560";
    context.font = "400 22px Arial, sans-serif";
    context.fillText("#PancasilaDalamBudaya", 540, 1180);

    return await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  };

  const downloadBlob = (blob: Blob) => {
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.download = "kartu-komitmen-pancasila.png";
    link.href = url;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadCard = async () => {
    const blob = await createCardBlob();
    if (!blob) return;
    downloadBlob(blob);
    setDownloaded(true);
    setFeedback("Kartu komitmen berhasil diunduh.");
  };

  const getCaption = () => `${commitment}${name.trim() ? ` — ${name.trim()}` : ""}\n\n#PancasilaDalamBudaya`;

  const shareCard = async () => {
    if (!name.trim()) return;
    try {
      const blob = await createCardBlob();
      if (!blob) throw new Error("Kartu tidak dapat dibuat.");
      const file = new File([blob], "kartu-komitmen-pancasila.png", { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ title: "Komitmen bijak bermedia", text: getCaption(), files: [file] });
        setFeedback("Kartu dan caption siap dibagikan.");
      } else {
        downloadBlob(blob);
        await navigator.clipboard.writeText(getCaption());
        setFeedback("Kartu diunduh dan caption disalin. Kamu bisa membagikan keduanya.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setFeedback("Caption belum bisa dibagikan. Coba salin caption.");
    }
  };

  const copyCaption = async () => {
    if (!name.trim()) return;
    try {
      await navigator.clipboard.writeText(getCaption());
      setFeedback("Caption berhasil disalin.");
    } catch {
      setFeedback("Clipboard tidak tersedia di browser ini.");
    }
  };

  return (
    <section className={`commitment-section${page ? " commitment-page-form-section" : ""}`} id={page ? "buat-kartumu" : "komitmen"} aria-labelledby={page ? "commitment-page-title" : "commitment-title"}>
      {page && (
        <div className="commitment-page-heading">
          <motion.p className="eyebrow" {...revealOnView(reduceMotion)}>BUAT KARTUMU</motion.p>
          <motion.h2 id="commitment-page-title" {...revealOnView(reduceMotion, 0.06)}>Pilih Janjimu</motion.h2>
          <motion.p {...revealOnView(reduceMotion, 0.12)}>Pilih satu komitmen, tulis namamu, lalu unduh kartunya. Namamu hanya tampil di layar ini dan tidak disimpan.</motion.p>
        </div>
      )}
      <div className="commitment-inner">
        <motion.div className={`commitment-form-column${page ? " commitment-page-form" : ""}`} {...revealOnView(reduceMotion)}>
          <p className="eyebrow">05 · KOMITMEN</p>
          <h2 id="commitment-title">Satu Janji Kecil, Dibagikan Bersama</h2>
          <p className="commitment-description">Pilih komitmen digitalmu, tuliskan namamu, lalu unduh kartunya dan bagikan ke Instagram atau TikTok. Kebiasaan baik menular lewat contoh.</p>

          <fieldset className="commitment-options">
            <legend>Pilih komitmenmu</legend>
            {commitments.map((item, index) => (
              <motion.label key={`commitment-${index}`} className={`commitment-option${commitment === item ? " is-selected" : ""}`} {...revealOnView(reduceMotion, index * 0.06)}>
                <input suppressHydrationWarning
                  checked={commitment === item}
                  name="commitment"
                  onChange={() => {
                    setCommitment(item);
                    setDownloaded(false);
                    setFeedback("");
                  }}
                  type="radio"
                  value={index}
                />
                <span>{item}</span>
              </motion.label>
            ))}
          </fieldset>

          <div className="commitment-name-field">
            <label htmlFor="commitment-name">Namamu</label>
            <input suppressHydrationWarning
              autoComplete="name"
              id="commitment-name"
              maxLength={32}
              onChange={(event) => {
                setName(event.target.value);
                setDownloaded(false);
                setFeedback("");
              }}
              placeholder="Tulis namamu"
              type="text"
              value={name}
            />
            <p>Namamu hanya tampil di layar ini dan tidak disimpan.</p>
          </div>

          {page ? (
            <div className="commitment-page-actions">
              <motion.button suppressHydrationWarning className="button-gold commitment-download" {...revealOnView(reduceMotion, 0.2)} disabled={!name.trim()} onClick={downloadCard} type="button">Unduh Kartu</motion.button>
              <motion.button suppressHydrationWarning className="button-outline commitment-secondary-action" {...revealOnView(reduceMotion, 0.24)} disabled={!name.trim()} onClick={shareCard} type="button">Bagikan</motion.button>
              <motion.button suppressHydrationWarning className="button-outline commitment-secondary-action" {...revealOnView(reduceMotion, 0.28)} disabled={!name.trim()} onClick={copyCaption} type="button">Salin Caption</motion.button>
            </div>
          ) : (
            <motion.button suppressHydrationWarning className="button-gold commitment-download" {...revealOnView(reduceMotion, 0.2)} disabled={!name.trim()} onClick={downloadCard} type="button">Buat Kartu Komitmen</motion.button>
          )}
          <p className="commitment-status" aria-live="polite" role="status">
            {feedback || (downloaded ? "Kartu komitmen berhasil diunduh." : "")}
          </p>
        </motion.div>

        <motion.div className="commitment-preview-column" {...revealOnView(reduceMotion, 0.12)}>
          <div className="commitment-preview" aria-label="Pratinjau kartu komitmen">
            <Image alt="Lambang Garuda Pancasila" className="commitment-logo" height={478} src="/images/logo-mark.png" width={648} />
            <h3>Saya berkomitmen bijak bermedia.</h3>
            <span className="commitment-rule" aria-hidden="true" />
            <p className="commitment-preview-text">{commitment}</p>
            <div className="commitment-signature">
              <p>{name.trim() || "Namamu"}</p>
              <span>#PancasilaDalamBudaya</span>
            </div>
          </div>
          <p className="commitment-preview-caption">Pratinjau kartu</p>
        </motion.div>
      </div>
    </section>
  );
}
