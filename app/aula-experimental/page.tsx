'use client'
import { useMemo, useState } from "react";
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

export default function AulaExperimental() {
  const [selectedSlotId, setSelectedSlotId] = useState("seg-sex-1830");
  const [name, setName] = useState("");
  const [limitations, setLimitations] = useState<string[]>([]);
  const [otherLimitation, setOtherLimitation] = useState("");
  const [cannotDo, setCannotDo] = useState("");
  const [withCaution, setWithCaution] = useState("");
  const [otherHealth, setOtherHealth] = useState("");

  const selectedSlot = SLOTS.find((slot) => slot.id === selectedSlotId) ?? SLOTS[0];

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

  const whatsappHref = useMemo(() => {
    const limitationText = limitations
      .map((item) =>
        item === "Outra"
          ? `Outra${otherLimitation.trim() ? `: ${otherLimitation.trim()}` : " (não detalhada)"}`
          : item
      )
      .join(", ");
    const lines = [
      name.trim()
        ? `Olá! Meu nome é ${name.trim()} e quero fazer 1 semana de aula experimental na CFB3.`
        : "Olá! Quero fazer 1 semana de aula experimental na CFB3.",
      `Horário de preferência: ${selectedSlot.day}, ${selectedSlot.time}.`,
      `Lesão / dificuldade: ${limitations.length > 0 ? limitationText : "não informada"}.`,
    ];
    if (cannotDo.trim()) lines.push(`NÃO posso fazer: ${cannotDo.trim()}`);
    if (withCaution.trim()) lines.push(`Posso fazer com ressalva: ${withCaution.trim()}`);
    if (otherHealth.trim()) lines.push(`Outra condição / dificuldade: ${otherHealth.trim()}`);
    lines.push("Pode me confirmar se tem vaga nesse horário?");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, selectedSlot, limitations, otherLimitation, cannotDo, withCaution, otherHealth]);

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
          Venha conhecer a CFB3, treinar com a gente por uma semana e sentir
          como é a comunidade. Não precisa ter experiência nem estar em forma:
          o treino é adaptado ao seu nível, com foco em técnica e segurança.
        </p>
      </section>

      <section className="px-6 pb-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: "1",
              title: "Escolha o horário",
              text: "Escolha abaixo o horário que funciona melhor para você, de segunda a sexta.",
            },
            {
              step: "2",
              title: "Conte suas limitações",
              text: "Marque lesões e escreva o que você não pode fazer. O coach já chega sabendo como adaptar seu treino.",
            },
            {
              step: "3",
              title: "Confirme no WhatsApp",
              text: "A mensagem vai pronta, sem áudio longo. É só enviar e a gente confirma sua vaga.",
            },
          ].map((item) => (
            <div key={item.step} className="bg-white/5 border border-white/10 rounded-xl p-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#9d172d] font-black text-lg mb-4">
                {item.step}
              </span>
              <h2 className="font-bold text-lg mb-2">{item.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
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

      <section className="px-6 pb-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4">O que levar</h2>
            <ul className="space-y-3 text-gray-300">
              <li>Roupa confortável para treinar</li>
              <li>Tênis fechado</li>
              <li>Garrafa de água</li>
              <li>Toalha, se preferir</li>
            </ul>
            <p className="text-gray-500 text-sm mt-4">
              Chegue uns 10 minutinhos antes da primeira aula. O resto a
              gente cuida: o coach explica tudo antes de começar.
            </p>
          </div>
          <div className="bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4">Dúvidas frequentes</h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-bold">Quanto dura a experimental?</p>
                <p className="text-gray-400">1 semana, no horário que você escolher.</p>
              </div>
              <div>
                <p className="font-bold">Preciso ter experiência?</p>
                <p className="text-gray-400">Não. O treino é adaptado ao seu nível.</p>
              </div>
              <div>
                <p className="font-bold">Quanto tempo dura cada aula?</p>
                <p className="text-gray-400">Cerca de 1 hora.</p>
              </div>
              <div>
                <p className="font-bold">E depois da semana experimental?</p>
                <p className="text-gray-400">
                  Se curtir, a gente te apresenta os planos: mensal R$ 245,
                  trimestral R$ 225/mês e semestral R$ 200/mês.
                </p>
              </div>
            </div>
          </div>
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
