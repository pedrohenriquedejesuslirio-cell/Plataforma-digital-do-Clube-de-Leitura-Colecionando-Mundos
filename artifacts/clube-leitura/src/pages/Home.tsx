import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Quote, Sparkles, MapPin, Instagram } from "lucide-react";
import logoSeal from "@assets/logo-sem-fundo.png";
import photoVespertino from "@assets/658972115_18428752096189679_1365122724822913836_n_1780602145589.webp";
import photoMatutino from "@assets/655164231_18202528822338419_3552079561953538263_n_1780602187632.webp";
import photoDiaMundial from "@assets/image_1780603863512.png";
import photoFIC from "@assets/image_1780603959038.png";
import photoCumbe from "@assets/image_1780604216108.png";
import photoFebic from "@assets/Captura_de_tela_15-10-2026_213147_www.instagram.com_1792110907576.jpeg";
import photoEncontroJunino from "@assets/image_1792196141131.png";
import photoMilset from "@assets/image_1792196316696.png";
import coverQuarto from "@assets/image_1780704812865.png";
import coverExtraordinario from "@assets/image_1780704839271.png";
import coverRacionais from "@assets/image_1780704969189.png";
import coverMissDavis from "@assets/image_1780705126433.png";
import coverVidasSecas from "@assets/image_1780705142178.png";
import coverAnneFrank from "@assets/image_1780705221358.png";
import coverAilton from "@assets/image_1780705285416.png";
import coverCordeis from "@assets/image_1780705366599.png";
import coverCumbe from "@assets/image_1792196685945.png";

// --- Components ---

function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <>
      <div 
        className="fixed top-0 left-0 w-4 h-4 bg-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      <div 
        className="fixed top-0 left-0 w-10 h-10 border border-primary rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out mix-blend-difference"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
    </>
  );
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm py-3" : "bg-transparent py-6"}`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group" data-testid="link-home">
          <img src={logoSeal} alt="Clube de Leitura CEPCV Seal" className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500" />
          <span className="font-serif font-bold text-xl tracking-wide text-foreground">CEPCV</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {[
            { id: "historia", label: "História" },
            { id: "marcos", label: "Marcos" },
            { id: "foco", label: "Foco 2026" },
            { id: "livros", label: "Livros" },
          ].map((item) => (
            <a 
              key={item.id} 
              href={`#${item.id}`}
              className="text-sm font-semibold tracking-widest uppercase text-foreground/70 hover:text-primary transition-colors"
              data-testid={`link-${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-ink pt-20">
      {/* Background ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-teal-dark/20 via-ink to-ink pointer-events-none" />
      
      <motion.div 
        style={{ y: y1, opacity }}
        className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-sm rounded-full px-5 py-2"
        >
          <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-white/60">
            Clube de Leitura do CEPCV · Santa Bárbara, BA
          </span>
        </motion.div>

        {/* Logo real do clube */}
        <motion.img
          initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          src={logoSeal}
          alt="Colecionando Mundos — Clube de Leitura CEPCV"
          className="w-52 h-52 md:w-72 md:h-72 mb-10"
          style={{
            filter: "drop-shadow(0 0 36px rgba(46,196,182,0.6))",
          }}
        />

        {/* Slogan — layered typography */}
        <div className="flex flex-col items-center leading-none mb-3">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="font-script text-5xl md:text-7xl text-teal drop-shadow-lg"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Colecionando
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="font-bold uppercase leading-none"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: "clamp(3.5rem, 13vw, 8rem)",
              letterSpacing: "0.1em",
              color: "#ffffff",
              textShadow: "0 0 80px rgba(46,196,182,0.4)",
            }}
          >
            MUNDOS
          </motion.span>
        </div>

        {/* ECG heartbeat line — from the club seal */}
        <motion.svg
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.75, duration: 1, ease: "easeOut" }}
          viewBox="0 0 260 32"
          className="w-64 h-8 mb-10 opacity-40"
          fill="none"
        >
          <polyline
            points="0,16 30,16 40,6 50,28 60,2 70,28 78,10 88,16 110,16 120,6 130,28 140,2 150,28 158,10 168,16 200,16 260,16"
            stroke="#2ec4b6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="italic text-white/50 text-base md:text-lg tracking-wide"
          style={{ fontFamily: "'Dancing Script', cursive", fontSize: "clamp(1rem, 2.5vw, 1.35rem)" }}
        >
          "Um leitor vive mil vidas antes de morrer"
        </motion.p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-teal text-xs tracking-widest uppercase font-bold">Descubra</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-teal to-transparent" />
      </motion.div>
    </section>
  );
}

function Historia() {
  return (
    <section id="historia" className="py-32 bg-background relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="font-serif text-primary tracking-widest uppercase font-bold text-sm">Nossa História</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-8 leading-tight">
              Onde tudo <br /><span className="text-primary font-script font-normal text-6xl md:text-7xl">começou</span>
            </h2>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                O clube nasceu em 2022 quando a professora da escola notou alunos lendo, discutindo e se divertindo com livros de forma espontânea. O que era um pequeno grupo virou um movimento.
              </p>
              <p>
                O Clube de Leitura CEPCV tornou-se uma jornada surreal, ajudando diversos alunos a crescerem na literatura, no conhecimento e na comunidade. Aqui, encontramos liberdade entre as páginas.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-3 text-primary font-semibold">
              <MapPin className="w-5 h-5" />
              <span>Santa Bárbara, Bahia</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-teal/10 rounded-3xl transform rotate-3" />
            <div className="absolute -inset-4 bg-ink/5 rounded-3xl transform -rotate-2" />
            <img 
              src={photoVespertino} 
              alt="Primeira reunião do clube" 
              className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/5] object-center grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Marcos() {
  return (
    <section id="marcos" className="py-32 bg-ink text-off-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            Nossos Marcos
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-script text-3xl text-teal"
          >
            Momentos que moldaram quem somos
          </motion.p>
        </div>

        <div className="space-y-32">
          {/* Marco 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 md:order-1 relative group">
              <img 
                src={photoVespertino} 
                alt="Turma do Vespertino" 
                className="rounded-xl shadow-2xl w-full object-contain"
              />
              <div className="absolute -bottom-6 -right-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                2022
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">A Primeira Reunião</h3>
              <p className="text-xl font-script text-off-white/70 mb-6">18 de Agosto de 2022 — Turma do Vespertino</p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                Quatro alunos vestiam a camisa azul da escola, um vestia branco. Um encontro simples que oficializou nossa existência. A paixão pela leitura nos uniu naquela tarde.
              </p>
            </div>
          </motion.div>

          {/* Marco 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">Roda de Conversa — Maria José</h3>
              <p className="text-xl font-script text-off-white/70 mb-6">Turma do Matutino</p>
              <p className="text-lg text-off-white/80 leading-relaxed mb-6">
                Uma Roda de Conversa com a professora Maria José de Lima Macedo com a temática: <strong>Entre cordéis, causos e vivências!</strong> Ela foi fundamental para a moldação do nosso Clube de Leitura.
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                Falamos sobre seus livros, sua vida e histórias de Santa Bárbara que pouca gente conhece. Um encontro para celebrar nossas raízes.
              </p>
            </div>
            <div className="relative group">
              <img 
                src={photoMatutino} 
                alt="Turma do Matutino com Professora Maria José" 
                className="rounded-xl shadow-2xl w-full object-contain"
              />
              <div className="absolute -bottom-6 -left-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                2023
              </div>
            </div>
          </motion.div>

          {/* Marco 3 — Dia Mundial do Livro 2024 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 md:order-1 relative group">
              <img 
                src={photoDiaMundial} 
                alt="Dia Mundial do Livro 2024 — Miss Davis" 
                className="rounded-xl shadow-2xl w-full object-contain"
              />
              <div className="absolute -bottom-6 -right-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                Abr 2024
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">Dia Mundial do Livro</h3>
              <p className="text-xl font-script text-off-white/70 mb-6">23 de Abril de 2024</p>
              <blockquote className="border-l-4 border-teal pl-5 mb-6 italic text-teal text-lg font-script">
                "Um livro é um brinquedo feito com letras. Ler é brincar!" 📚
              </blockquote>
              <p className="text-lg text-off-white/80 leading-relaxed">
                Para celebrar o Dia Mundial do Livro, o clube se reuniu com a obra <strong>Miss Davis</strong> em mãos. Um encontro cheio de alegria, orgulho e a certeza de que a leitura transforma vidas.
              </p>
            </div>
          </motion.div>

          {/* Marco 4 — FIC 2024 */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">Festival de Invenção e Criatividade</h3>
              <p className="text-xl font-script text-off-white/70 mb-6">FIC — 2024</p>
              <p className="text-lg text-off-white/80 leading-relaxed mb-6">
                Participar do Festival de Invenção de Criatividade (FIC) foi uma experiência muito importante — conseguimos trocar ideias e experiências enriquecedoras com outros participantes.
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                A diversidade de opiniões e a paixão pela leitura nos uniram em um ambiente colaborativo e inspirador. Foi um momento incrível para expandir nossos horizontes literários e fortalecer os laços de amizade dentro do Clube.
              </p>
              <blockquote className="border-l-4 border-teal pl-5 mt-6 italic text-teal text-base font-script">
                "A leitura de um bom livro é um diálogo incessante: o livro fala e a alma responde." — André Maurois
              </blockquote>
            </div>
            <div className="relative group">
              <img 
                src={photoFIC} 
                alt="Festival de Invenção e Criatividade — FIC 2024" 
                className="rounded-xl shadow-2xl w-full object-contain"
              />
              <div className="absolute -bottom-6 -left-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                2024
              </div>
            </div>
          </motion.div>

          {/* Marco 5 — Cumbe & Roda de Conversa CEEF */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 md:order-1 relative group">
              <img 
                src={photoCumbe} 
                alt="Roda de Conversa com Cumbe — Feira de Santana 2024" 
                className="rounded-xl shadow-2xl w-full object-contain"
              />
              <div className="absolute -bottom-6 -right-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                Ago 2024
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">Leitura vai além dos muros</h3>
              <p className="text-xl font-script text-off-white/70 mb-6">20 de Julho · 17 de Agosto de 2024</p>
              <p className="text-lg text-off-white/80 leading-relaxed mb-6">
                Uma das propostas desse ano: levar o Clube de Leitura para outros espaços! Socializando leituras, discutindo obras de escritores <strong>negros e negras</strong>, incentivando e trocando dicas de livros. 📚
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                No dia 17 de Agosto escrevemos mais um capítulo da nossa história participando de uma <strong>Roda de Conversa no Centro Educacional Eulina Felipe</strong>, em Feira de Santana, a convite da querida professora Manuele Costa. O que nós amamos fazer! 🥰
              </p>
            </div>
          </motion.div>

          {/* Marco 6 — 1º lugar na FEBIC 2024 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="relative group">
              <img
                src={photoFebic}
                alt="Integrantes do Clube de Leitura celebram o primeiro lugar na FEBIC 2024 com troféu e flores"
                className="rounded-xl shadow-2xl w-full h-auto object-contain"
              />
              <div className="absolute -bottom-6 -left-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                1º lugar · 2024
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">
                Uma conquista para celebrar
              </h3>
              <p className="text-xl font-script text-off-white/70 mb-6">
                IX Feira Brasileira de Iniciação Científica — Setembro de 2024
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                Em Pomerode, Santa Catarina, representamos Santa Bárbara e a Bahia
                na IX FEBIC. Depois de meses de preparação e dedicação, conquistamos
                o <strong>1º lugar na área de Linguagens</strong>. Um reconhecimento
                do esforço coletivo e do protagonismo dos nossos estudantes.
              </p>
            </div>
          </motion.div>

          {/* Marco 7 — Expo Nacional MILSET Brasil 2025 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 md:order-1 relative group">
              <img
                src={photoMilset}
                alt="Laisy de Jesus, Pedro H. Lírio e Stephany Rocha apresentam o projeto do Clube de Leitura na Expo Nacional MILSET Brasil, em Fortaleza"
                className="rounded-xl shadow-2xl w-full h-auto object-contain"
              />
              <div className="absolute -bottom-6 -right-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                Fortaleza · 2025
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">
                A leitura em novos espaços
              </h3>
              <p className="text-xl font-script text-off-white/70 mb-6">
                Expo Nacional MILSET Brasil — Fortaleza, CE · 2025
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                Em Fortaleza, Laisy de Jesus, Pedro H. Lírio e Stephany Rocha
                apresentaram o projeto com leveza, clareza e determinação.
                Levamos a importância da leitura a uma feira científica e
                fortalecemos a presença da literatura feminina nos espaços escolares.
              </p>
            </div>
          </motion.div>

          {/* Marco 8 — Encontro junino de leitura */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="relative group">
              <img
                src={photoEncontroJunino}
                alt="Encontro do Clube de Leitura com os estudantes, a professora e um convidado usando camisa dos Racionais MC's"
                className="rounded-xl shadow-2xl w-full h-auto object-contain"
              />
              <div className="absolute -bottom-6 -left-6 bg-teal text-ink p-4 rounded-lg font-serif font-bold text-xl shadow-xl group-hover:-translate-y-2 transition-transform">
                11 Jun 2026
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-serif font-bold mb-4 text-teal">
                Encontro junino: música e leitura
              </h3>
              <p className="text-xl font-script text-off-white/70 mb-6">
                11 de junho de 2026 · Encerramento do semestre
              </p>
              <p className="text-lg text-off-white/80 leading-relaxed">
                No clima junino, nos reunimos para encerrar o semestre. A música
                estudada foi <strong>“Jorge da Capadócia”</strong>, dos Racionais
                MC's, em um encontro que também celebrou a leitura de{" "}
                <strong>Sobrevivendo no Inferno</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Foco2026() {
  return (
    <section id="foco" className="py-24 bg-teal text-ink relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
        <Sparkles className="w-64 h-64" />
      </div>
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center justify-center p-4 bg-ink text-off-white rounded-full mb-8 shadow-xl"
        >
          <Sparkles className="w-6 h-6 mr-3 text-teal" />
          <span className="font-serif font-bold tracking-wider uppercase">Foco 2026</span>
          <Sparkles className="w-6 h-6 ml-3 text-teal" />
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
          Colecionando Mundos
          <span className="font-script text-6xl md:text-8xl text-off-white font-normal block mt-2">
            em Rede
          </span>
        </h2>

        <p className="text-sm md:text-base font-bold uppercase tracking-wider mb-6">
          Tecnologia e protagonismo juvenil na escola pública
        </p>

        <p className="text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
          Em 2026, nosso objetivo principal é desenvolver e gerenciar uma plataforma
          digital colaborativa para divulgar as ações e produções do Clube de
          Leitura, incentivando o letramento literário e o protagonismo estudantil.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {[
            {
              title: "Preservar a memória do clube",
              description: "Registrar a história, os encontros e as atividades do Clube de Leitura.",
            },
            {
              title: "Incentivar a leitura crítica",
              description: "Manter a valorização de escritoras negras como um objetivo, junto à leitura crítica de obras de autoria negra e feminina.",
            },
            {
              title: "Dar visibilidade aos estudantes",
              description: "Divulgar resenhas, desenhos, colagens e outras produções autorais.",
            },
            {
              title: "Integrar tecnologia e educação",
              description: "Ampliar o acesso à literatura e facilitar a participação da comunidade escolar.",
            },
          ].map((goal) => (
            <div
              key={goal.title}
              className="rounded-2xl border border-ink/20 bg-ink/10 p-5"
            >
              <h3 className="font-serif font-bold text-lg">{goal.title}</h3>
              <p className="mt-2 text-sm md:text-base leading-relaxed">
                {goal.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-base md:text-lg font-medium leading-relaxed max-w-3xl mx-auto">
          A biblioteca digital pode fortalecer esses objetivos como uma ferramenta
          de apoio; o foco central continua sendo a leitura e o protagonismo juvenil.
        </p>
      </div>
    </section>
  );
}

function Livros() {
  const books: {
    title: string;
    author: string;
    cover: string;
    desc: string;
    current?: boolean;
    link?: string;
  }[] = [
    {
      title: "Racionais MC's: Sobrevivendo no Inferno",
      author: "Racionais MC's",
      cover: coverRacionais,
      desc: "A obra-prima do rap nacional. Letras que denunciam a violência, o racismo e a desigualdade nas periferias brasileiras — um manifesto poético e político que ecoa até hoje.",
      current: true,
      link: "https://www.academia.edu/51979535/Racionais_MC_s_Sobrevivendo_no_Inferno_",
    },
    {
      title: "Cumbe",
      author: "Marcelo D'Salete",
      cover: coverCumbe,
      desc: "Quadrinho premiado que revisita o Brasil colonial pelo olhar de pessoas escravizadas, mostrando suas dores, afetos e formas de resistência à violência escravocrata.",
      link: "https://pt.scribd.com/document/536073234/Marcelo-D-Salete-Cumbe",
    },
    {
      title: "Entre Cordéis, Causos e Vivências",
      author: "Maria José de Lima Macedo",
      cover: coverCordeis,
      desc: "Histórias de Santa Bárbara contadas pela própria professora Maria José, nossa grande inspiração. Cordel, memória e identidade nordestina em cada página.",
    },
    {
      title: "Miss Davis",
      author: "Sybille Titeux de la Croix & Amazing Ameziane",
      cover: coverMissDavis,
      desc: "Uma graphic novel poderosa sobre a vida e as lutas de Angela Davis, ícone da resistência negra e dos direitos civis nos Estados Unidos.",
      link: "https://pt.scribd.com/document/744661714/Miss-Davis-Trechos-Org",
    },
    {
      title: "Quarto de Despejo",
      author: "Carolina Maria de Jesus",
      cover: coverQuarto,
      desc: "Diário de uma favelada em São Paulo. Carolina escrevia nos restos de papel que catava no lixo — uma das obras mais importantes e comoventes da literatura brasileira.",
      link: "https://dpid.cidadaopg.sp.gov.br/pde/arquivos/1623677495235~Quarto%20de%20Despejo%20-%20Maria%20Carolina%20de%20Jesus.pdf.pdf",
    },
    {
      title: "Extraordinário",
      author: "R.J. Palacio",
      cover: coverExtraordinario,
      desc: "A história de Auggie, um menino com uma deformação facial que entra pela primeira vez na escola. Uma lição inesquecível sobre empatia, amizade e coragem.",
      link: "https://ima-rs.com.br/wp-content/uploads/2018/11/8o.-ano-Extraordin%C3%A1rio-R.-J.-Palacio.pdf",
    },
    {
      title: "Vidas Secas",
      author: "Graciliano Ramos",
      cover: coverVidasSecas,
      desc: "O retrato brutal da seca e da miséria no sertão nordestino. Fabiano e sua família lutam pela sobrevivência num ciclo sem fim de sofrimento e esperança.",
      link: "https://www.baixelivros.com.br/download-gratuito?vidas-secas.pdf&pdf=https%3A%2F%2Farchivepublicdomain.com%2Ffiles%2F2025%2F01%2Fvidas-secas.pdf&title=Vidas%20Secas%20%26%238211%3B%20Graciliano%20Ramos&post_id=28329&view",
    },
    {
      title: "O Diário de Anne Frank",
      author: "Anne Frank",
      cover: coverAnneFrank,
      desc: "O diário mais famoso do mundo. Anne Frank escreveu sobre esperança e humanidade enquanto se escondia dos nazistas — um testemunho que nunca deve ser esquecido.",
      link: "https://diegodelpasso.com/wp-content/uploads/2016/05/o-dic3a1rio-de-anne-frank.pdf",
    },
    {
      title: "Ideias para Adiar o Fim do Mundo",
      author: "Ailton Krenak",
      cover: coverAilton,
      desc: "O pensador indígena Ailton Krenak propõe um olhar sobre o mundo que une natureza, ancestralidade e resistência — um convite urgente à reflexão e à escuta.",
      link: "https://cpdel.ifcs.ufrj.br/wp-content/uploads/2020/10/Ailton-Krenak-Ideias-para-adiar-o-fim-do-mundo.pdf",
    },
  ];

  return (
    <section id="livros" className="py-32 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-4">Livros</h2>
          <p className="font-script text-3xl text-primary">Mundos que já viajamos juntos</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {books.map((book, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group relative flex flex-col"
            >
              {/* Current badge */}
              {book.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-teal text-ink text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
                  📖 Lendo Agora
                </div>
              )}

              {/* Book cover */}
              <div className="relative overflow-hidden rounded-xl shadow-lg aspect-[2/3] mb-4 bg-card border border-border">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Description overlay on hover */}
                <div className="absolute inset-0 bg-ink/90 flex items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
                  <p className="text-off-white text-sm leading-relaxed text-center">
                    {book.desc}
                  </p>
                </div>
              </div>

              {/* Title & author */}
              <h3 className="font-serif font-bold text-foreground text-sm md:text-base leading-snug mb-1 line-clamp-2">
                {book.title}
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm">{book.author}</p>
              {book.link && (
                <a
                  href={book.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ler ${book.title} (abre em uma nova aba)`}
                  className="mt-2 inline-flex min-h-8 items-center rounded-md text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Ler livro
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-12 italic">
          Passe o mouse sobre a capa para ler a descrição 📚
        </p>
      </div>
    </section>
  );
}

function Timeline() {
  const events = [
    { date: "18 Ago 2022", title: "Primeira Reunião — Turma do Vespertino" },
    { date: "2022", title: "Roda com a Turma do Matutino" },
    { date: "Mai 2023", title: "Roda de Conversa com Maria José — Entre Cordéis, Causos e Vivências" },
    { date: "Ago 2023", title: "Aniversário do Clube!" },
    { date: "23 Abr 2024", title: "Dia Mundial do Livro — Miss Davis em mãos 📚" },
    { date: "2024", title: "Festival de Invenção e Criatividade (FIC)" },
    { date: "17 Ago 2024", title: "Roda de Conversa no Centro Educacional Eulina Felipe — Feira de Santana" },
    { date: "Set 2024", title: "IX FEBIC — 1º lugar na área de Linguagens, em Pomerode (SC)" },
    { date: "2025", title: "Expo Nacional MILSET Brasil — apresentação do projeto em Fortaleza (CE)" },
    { date: "2025", title: "Ano das Mulheres — Novos livros, novas vozes" },
    { date: "11 Jun 2026", title: "Encontro junino — leitura de Sobrevivendo no Inferno e estudo de “Jorge da Capadócia”" },
  ];

  return (
    <section className="py-32 bg-ink text-off-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-20 text-teal">Nossa Linha do Tempo</h2>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-teal before:to-transparent">
          {events.map((event, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-ink bg-teal shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow" />
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-off-white/5 border border-off-white/10 hover:bg-off-white/10 transition-colors">
                <div className="font-script text-2xl text-teal mb-1">{event.date}</div>
                <h3 className="font-serif font-bold text-xl text-off-white leading-tight">{event.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink border-t border-teal/20 pt-20 pb-10 text-center">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <img src={logoSeal} alt="Seal" className="w-24 h-24 mb-8 opacity-80" />
        <h2 className="font-serif text-3xl font-bold text-off-white mb-2">Clube de Leitura do CEPCV</h2>
        <p className="font-script text-2xl text-teal mb-8">Colecionando Mundos</p>
        
        <a 
          href="https://www.instagram.com/clubedolivro_cepcv" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-teal text-ink font-bold uppercase tracking-wider rounded-full hover:bg-off-white transition-colors"
          data-testid="link-instagram"
        >
          <Instagram className="w-5 h-5" />
          <span>Siga no Instagram</span>
        </a>
        
        <div className="w-full max-w-md h-px bg-teal/20 my-12" />
        
        <p className="text-off-white/40 text-sm">
          &copy; {new Date().getFullYear()} Clube de Leitura CEPCV. Todos os direitos reservados.<br/>
          Santa Bárbara, Bahia.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-background">
      <CustomCursor />
      <NavBar />
      <Hero />
      <Historia />
      <Marcos />
      <Foco2026 />
      <Livros />
      <Timeline />
      <Footer />
    </div>
  );
}
