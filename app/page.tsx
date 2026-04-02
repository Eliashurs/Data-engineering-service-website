import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, FastForward, ShieldCheck, Mail, Phone, MapPin } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1c1e] text-slate-100 font-sans antialiased scroll-smooth">
      
      {/* 1. NAVIGOINTIPALKKI JA NAPPI */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1c1e]/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-russo text-2xl text-brand-accent">Stats House</div>
          
          {/* TÄMÄ ON SE NAPPI */}
       <a href="#ota-yhteytta" className="group relative inline-block">
  {/* LIUKUVÄRINEN REUNUS (Näkyy koko ajan, kirkastuu hoverissa) */}
  <div className="absolute -inset-px rounded-full bg-linear-to-r from-yellow-100 via-brand-accent to-yellow-300 opacity-60 group-hover:opacity-100 transition-opacity duration-500 blur-[0.5px]" />
  
  <Button 
     variant="ghost"
    className="
      /* Rakenne ja Tausta */
      relative rounded-full bg-[#1f2122] px-7 py-3 h-auto
      
      /* Fontti ja Pehmeys */
      font-['transducer', sans-serif] font-bold text-[20px] text-white antialiased tracking-tight
      
      /* 3. LIUKUVÄRI-HOVER (Kulta/Keltainen paletti) */
    hover:bg-linear-to-r hover:from-gray-300 hover:via-brand-accent hover:to-gray-300 
    hover:text-[#555758] /* Teksti tummaksi, jotta se erottuu keltaisesta taustasta */
    
    /* 4. TEHOSTEET JA ANIMAATIO */
    hover:shadow-[0_0_25px_rgba(250,204,21,0.4)]
    hover:scale-105
    transition-all duration-500 ease-in-out 
    border-none
  "
  >
    Ota yhteyttä
  </Button>
</a>
  </div>
</nav>

      {/* Hero-osio */}
      <section className="container mx-auto px-4 pt-56 pb-20 text-center relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-accent/5 rounded-full blur-[150px] -z-10" />

        <h1 className="font-russo text-6xl md:text-8xl tracking-normal mb-8 bg-linear-to-r from-yellow-100 via-brand-accent to-yellow-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(250,204,21,0.25)]">
          Stats House
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-16 font-medium tracking-tight leading-relaxed">
          Rakennamme skaalautuvat ja luotettavat tietovirrat, joiden päälle moderni liiketoimintasi rakentuu.
        </p>

        <div className="flex justify-center">
          {/* Vaihdettu linkiksi myös Hero-nappi */}
          <a href="#ota-yhteytta">
            <Button 
              size="lg" 
              variant="outline"
              className="font-sans text-lg font-light uppercase tracking-[0.3em] h-16 px-10 rounded-full bg-[#1a1c1e] border-2 border-slate-600 text-slate-100 shadow-[0_0_15px_rgba(163,230,53,0.05)] hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/5 hover:shadow-[0_0_35px_rgba(250,204,21,0.25)] hover:scale-105 transition-all duration-300 ease-out"
            >
              Tutustu lisää
            </Button>
          </a>
        </div>
      </section>

      {/* Palvelut-kortit (pidetty ennallaan) */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <Card className="bg-[#212327]/50 backdrop-blur-sm border-slate-800/50 rounded-[2.5rem] shadow-2xl hover:shadow-brand-accent/5 hover:-translate-y-3 transition-all duration-500 group overflow-hidden relative">
            <CardHeader className="pt-10 px-10">
              <div className="w-16 h-16 rounded-2xl bg-brand-accent/5 flex items-center justify-center mb-6 group-hover:bg-brand-accent/10 transition-colors duration-500">
                <Database className="h-8 w-8 text-brand-accent group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardTitle className="text-2xl font-bold tracking-tight text-slate-100">Arkkitehtuuri</CardTitle>
            </CardHeader>
            <CardContent className="pb-10 px-10">
              <p className="text-slate-400 leading-relaxed">Suunnittelemme kestävät data-arkkitehtuurit ja pilviratkaisut.</p>
            </CardContent>
          </Card>
          {/* ... muut kortit ... */}
             {/* Kortti 2 */}

          <Card className="bg-[#212327]/50 backdrop-blur-sm border-slate-800/50 rounded-[2.5rem] shadow-2xl hover:shadow-brand-accent/5 hover:-translate-y-3 transition-all duration-500 group overflow-hidden relative">

            <CardHeader className="pt-10 px-10">

              <div className="w-16 h-16 rounded-2xl bg-brand-accent/5 flex items-center justify-center mb-6 group-hover:bg-brand-accent/10 transition-colors duration-500">

                <FastForward className="h-8 w-8 text-brand-accent group-hover:scale-110 transition-transform duration-500" />

              </div>

              <CardTitle className="text-2xl font-bold tracking-tight text-slate-100">

                ETL-putkistot

              </CardTitle>

            </CardHeader>

            <CardContent className="pb-10 px-10">

              <p className="text-slate-400 leading-relaxed font-normal">

                Automatisoidut tiedonkeruu- ja muunnosprosessit, jotka toimivat ilman katkoja.

              </p>

            </CardContent>

          </Card>


          {/* Kortti 3 */}

          <Card className="bg-[#212327]/50 backdrop-blur-sm border-slate-800/50 rounded-[2.5rem] shadow-2xl hover:shadow-brand-accent/5 hover:-translate-y-3 transition-all duration-500 group overflow-hidden relative">

            <CardHeader className="pt-10 px-10">

              <div className="w-16 h-16 rounded-2xl bg-brand-accent/5 flex items-center justify-center mb-6 group-hover:bg-brand-accent/10 transition-colors duration-500">

                <ShieldCheck className="h-8 w-8 text-brand-accent group-hover:scale-110 transition-transform duration-500" />

              </div>

              <CardTitle className="text-2xl font-bold tracking-tight text-slate-100">

                Laatu & Valvonta

              </CardTitle>

            </CardHeader>

            <CardContent className="pb-10 px-10">

              <p className="text-slate-400 leading-relaxed font-normal">

                Varmistamme datan oikeellisuuden ja rakennamme automaattiset hälytykset poikkeamista.

              </p>

            </CardContent>

          </Card> 
        </div>
      </section>

      {/* 2. OTA YHTEYTTÄ -OSIO (Dala Clinic -tyylinen) */}
      <section id="ota-yhteytta" className="container mx-auto px-4 py-32 relative z-10 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-russo mb-4 text-slate-100">Ota yhteyttä</h2>
            <p className="text-slate-400">Suunnitellaan yhdessä teidän tarpeisiin sopiva ratkaisu.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Lomake */}
            <div className="space-y-6">
              <input type="text" placeholder="Nimesi" className="w-full bg-[#212327] border border-slate-700 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors" />
              <input type="email" placeholder="Sähköposti" className="w-full bg-[#212327] border border-slate-700 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors" />
              <textarea placeholder="Viestisi" rows={4} className="w-full bg-[#212327] border border-slate-700 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors"></textarea>
              <Button className="w-full h-14 rounded-2xl bg-brand-accent text-[#1a1c1e] font-bold text-lg hover:bg-yellow-400 transition-all">Lähetä viesti</Button>
            </div>

            {/* Yhteystiedot */}
            <div className="flex flex-col justify-center space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center"><Mail className="text-brand-accent" /></div>
                <div><p className="text-sm text-slate-500 uppercase tracking-widest">Sähköposti</p><p className="text-lg">info@statshouse.fi</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center"><Phone className="text-brand-accent" /></div>
                <div><p className="text-sm text-slate-500 uppercase tracking-widest">Puhelin</p><p className="text-lg">+358 40 123 4567</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center"><MapPin className="text-brand-accent" /></div>
                <div><p className="text-sm text-slate-500 uppercase tracking-widest">Toimisto</p><p className="text-lg">Helsinki, Finland</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-slate-600 text-sm border-t border-slate-800/30">
        &copy; 2024 Stats House. Kaikki oikeudet pidätetään.
      </footer>
    </div>
  )
}