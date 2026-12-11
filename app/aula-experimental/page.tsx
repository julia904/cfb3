'use client'
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const WHATSAPP_NUMBER = "5514997709326";

const SLOTS = [
  { id: "seg-sex-06", day: "Segunda a sexta", time: "06h às 07h" },
  { id: "seg-sex-07", day: "Segunda a sexta", time: "07h às 08h" },
  { id: "seg-sex-1730", day: "Segunda a sexta", time: "17h30 às 18h30" },
  { id: "seg-sex-1830", day: "Segunda a sexta", time: "18h30 às 19h30" },
  { id: "seg-sex-1930", day: "Segunda a sexta", time: "19h30 às 20h30" },
];

const LIMITATION_OPTIONS = [
  "Joelho",
  "Ombro",
  "Lombar / coluna",
  "Tornozelo",
  "Punho",
  "Quadril",
  "Outra",
  "Nenhuma",
];

const WEEKDAY_LONG = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

const WEEKDAY_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function getNextWeekDays(): Date[] {
  const today = new Date();
  const daysUntilNextMonday = ((8 - today.getDay()) % 7) || 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() + daysUntilNextMonday);
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return date;
  });
}

function formatShortDate(date: Date): string {
  return `${date.getDate()}/${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export default function AulaExperimental() {
  const [selectedSlotId, setSelectedSlotId] = useState("seg-sex-1830");
  const [nextWeekDays, setNextWeekDays] = useState(getNextWeekDays);
  const [selectedStartIndex, setSelectedStartIndex] = useState(0);

  // Recalcula no celular/computador de quem abre a página, para os dias
  // da próxima semana estarem sempre certos mesmo sem novo deploy.
  useEffect(() => {
    setNextWeekDays(getNextWeekDays());
  }, []);
  const [name, setName] = useState("");
  const [limitations, setLimitations] = useState<string[]>([]);
  const [otherLimitation, setOtherLimitation] = useState("");
  const [cannotDo, setCannotDo] = useState("");
  const [withCaution, setWithCaution] = useState("");
  const [otherHealth, setOtherHealth] = useState("");

  const selectedSlot = SLOTS.find((slot) => slot.id === selectedSlotId) ?? SLOTS[0];
  const selectedStart = nextWeekDays[selectedStartIndex] ?? nextWeekDays[0];

  const toggleLimitation = (option: string) => {
    setLimitations((current) => {
      if (option === "Nenhuma") {
        return current.includes("Nenhuma") ? [] : ["Nenhuma"];
      }
      const withoutNone = current.filter((item) => item !== "Nenhuma");
      return withoutNone.includes(option)
        ? withoutNone.filter((item) => item !== option)
        : [...withoutNone, option];
    });
  };

  const limitationText = limitations
    .map((item) =>
      item === "Outra"
        ? `Outra${otherLimitation.trim() ? `: ${otherLimitation.trim()}` : " (não detalhada)"}`
        : item
    )
    .join(", ");

  const whatsappHref = useMemo(() => {
    const lines = [
      name.trim()
        ? `Olá! Meu nome é ${name.trim()} e quero fazer 1 semana de aula experimental na CFB3.`
        : "Olá! Quero fazer 1 semana de aula experimental na CFB3.",
      `Horário de preferência: ${selectedSlot.day}, ${selectedSlot.time}.`,
      `Começo: ${WEEKDAY_LONG[selectedStart.getDay()]}, ${formatShortDate(selectedStart)}.`,
      `Lesão / dificuldade: ${limitations.length > 0 ? limitationText : "não informada"}.`,
    ];
    if (cannotDo.trim()) lines.push(`NÃO posso fazer: ${cannotDo.trim()}`);
    if (withCaution.trim()) lines.push(`Posso fazer com ressalva: ${withCaution.trim()}`);
    if (otherHealth.trim()) lines.push(`Outra condição / dificuldade: ${otherHealth.trim()}`);
    lines.push("Pode me confirmar se tem vaga nesse horário?");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, selectedSlot, selectedStart, limitationText, cannotDo, withCaution, otherHealth]);

  return (
    <main className="bg-black text-white min-h-screen">
      <header className="sticky top-0 z-50 bg-black/70 backdrop-blur-md">
        <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
          <Link href="/" className="flex items-center">
            <img src="/Cfb3LogoDeitada2.png" alt="CFB3" className="h-13 object-contain" />
          </Link>
          <Link href="/" className="text-sm text-gray-300 hover:text-white transition">
            Voltar ao site
          </Link>
        </div>
      </header>

      <section className="px-6 pt-12 pb-10 text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
          Primeira vez no box?
        </span>
        <h1 className="text-4xl md:text-6xl font-bold italic mt-6 mb-4">
          1 semana de <span className="text-[#9d172d]">aula experimental</span>
        </h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          Faça 1 semana experimental na CFB3 e descubra se é pra você. Se
          curtir, é só escolher um plano e continuar treinando com a gente.
        </p>
      </section>

      <section className="px-6 pb-12 max-w-3xl mx-auto">
        <div className="bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-2">Agende sua semana experimental</h2>
          <p className="text-gray-400 text-sm mb-6">
            Preencha em menos de 1 minuto. A experimental é de segunda a
            sexta — aos sábados não é possível agendar a experimental.
          </p>

          <label className="block text-sm font-semibold mb-2" htmlFor="nome">
            Seu nome
          </label>
          <input
            id="nome"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 mb-6 text-base outline-none focus:border-[#9d172d] placeholder:text-gray-500"
          />

          <p className="text-sm font-semibold mb-2">Horário de preferência</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
            {SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSelectedSlotId(slot.id)}
                className={`text-left p-4 rounded-xl border transition min-h-[64px] ${
                  slot.id === selectedSlotId
                    ? "bg-[#9d172d] border-[#9d172d]"
                    : "bg-white/5 border-white/10 hover:border-white/30"
                }`}
              >
                <span className="block text-xs uppercase tracking-widest text-gray-300">
                  {slot.day}
                </span>
                <span className="block text-lg font-bold mt-1">{slot.time}</span>
              </button>
            ))}
          </div>
          <p className="text-gray-500 text-xs mb-8">
            Aulas de segunda a sexta. O treinão de sábado às 09h não faz
            parte da semana experimental.
          </p>

          <p className="text-sm font-semibold mb-2">Quando você quer começar?</p>
          <p className="text-gray-400 text-sm mb-3">
            A semana experimental começa na próxima semana, no dia que você escolher.
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {nextWeekDays.map((date, i) => {
              const active = i === selectedStartIndex;
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => setSelectedStartIndex(i)}
                  aria-pressed={active}
                  className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition min-h-[44px] ${
                    active
                      ? "bg-[#9d172d] border-[#9d172d] text-white"
                      : "bg-white/5 border-white/15 text-gray-300 hover:border-white/40"
                  }`}
                >
                  {WEEKDAY_SHORT[date.getDay()]} {formatShortDate(date)}
                </button>
              );
            })}
          </div>

          <h3 className="text-lg font-bold mb-1">Saúde e limitações</h3>
          <p className="text-gray-400 text-sm mb-4">
            Para o coach adaptar seu treino com segurança. Essas informações
            vão só para o coach, pelo WhatsApp.
          </p>

          <p className="text-sm font-semibold mb-2">
            Você tem alguma lesão ou dificuldade?
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {LIMITATION_OPTIONS.map((option) => {
              const active = limitations.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleLimitation(option)}
                  aria-pressed={active}
                  className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition min-h-[44px] ${
                    active
                      ? "bg-[#9d172d] border-[#9d172d] text-white"
                      : "bg-white/5 border-white/15 text-gray-300 hover:border-white/40"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {limitations.includes("Outra") && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2" htmlFor="outra-lesao">
                Qual outra lesão ou dificuldade?
              </label>
              <input
                id="outra-lesao"
                type="text"
                value={otherLimitation}
                onChange={(event) => setOtherLimitation(event.target.value)}
                placeholder="Descreva aqui"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-base outline-none focus:border-[#9d172d] placeholder:text-gray-500"
              />
            </div>
          )}

          <label className="block text-sm font-semibold mb-2" htmlFor="nao-posso">
            Tem algum movimento que você NÃO pode fazer?
          </label>
          <textarea
            id="nao-posso"
            value={cannotDo}
            onChange={(event) => setCannotDo(event.target.value)}
            placeholder="Ex.: agachamento profundo, correr, pular corda"
            rows={2}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 mb-5 text-base outline-none focus:border-[#9d172d] placeholder:text-gray-500 resize-none"
          />

          <label className="block text-sm font-semibold mb-2" htmlFor="ressalva">
            Pode fazer, mas com ressalva?
          </label>
          <textarea
            id="ressalva"
            value={withCaution}
            onChange={(event) => setWithCaution(event.target.value)}
            placeholder="Ex.: posso agachar, mas sem carga; posso correr só distâncias curtas"
            rows={2}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 mb-5 text-base outline-none focus:border-[#9d172d] placeholder:text-gray-500 resize-none"
          />

          <label className="block text-sm font-semibold mb-2" htmlFor="outra">
            Alguma outra dificuldade ou condição de saúde?
          </label>
          <textarea
            id="outra"
            value={otherHealth}
            onChange={(event) => setOtherHealth(event.target.value)}
            placeholder="Ex.: asma, pressão alta, cirurgia recente"
            rows={2}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 mb-6 text-base outline-none focus:border-[#9d172d] placeholder:text-gray-500 resize-none"
          />

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#9d172d] hover:bg-[#7f1224] transition px-6 py-4 rounded-full font-bold text-center"
          >
            <FaWhatsapp size={20} />
            Enviar no WhatsApp — {selectedSlot.time}
          </a>
          <p className="text-center text-gray-500 text-xs mt-3">
            A mensagem vai pronta com horário e limitações. É só enviar, sem
            precisar gravar áudio.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 text-center max-w-md mx-auto">
        <img src="/Cfb3Logo2.png" alt="CFB3 Logo" className="w-36 mx-auto mb-6" />
        <h2 className="text-2xl font-bold mb-3">Onde estamos</h2>
        <p className="text-gray-400 mb-6">
          R. Wilson Pedro Speridião, 3-142 — Jardim Vitória, Bauru/SP
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="https://www.instagram.com/cfb_3?igsh=bXRwZjF4OXhtZXM2"
            target="_blank"
            rel="noreferrer"
            className="bg-white/10 p-4 rounded-full hover:bg-[#9d172d] transition hover:scale-110"
            aria-label="Instagram da CFB3"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="https://wa.me/5514997709326"
            target="_blank"
            rel="noreferrer"
            className="bg-white/10 p-4 rounded-full hover:bg-[#9d172d] transition hover:scale-110"
            aria-label="WhatsApp da CFB3"
          >
            <FaWhatsapp size={20} />
          </a>
          <a
            href="https://maps.google.com/?q=R.+Wilson+Pedro+Speridião+3-142+Jardim+Vitória+Bauru+SP+17055-812"
            target="_blank"
            rel="noreferrer"
            className="bg-white/10 p-4 rounded-full hover:bg-[#9d172d] transition hover:scale-110"
            aria-label="Localização da CFB3 no Google Maps"
          >
            <FaLocationDot size={20} />
          </a>
        </div>
        <p className="mt-8">
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition underline">
            Voltar para a página inicial
          </Link>
        </p>
      </section>
    </main>
  );
}
