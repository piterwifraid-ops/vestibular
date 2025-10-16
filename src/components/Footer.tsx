import { Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full bg-secondary text-primary-foreground mt-auto">
      {/* Top Footer Section */}
      <section className="container mx-auto px-4 pt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* App Downloads */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <small className="font-light">Aplicativo oficial da UNIP</small>
            <br />
            <div className="flex gap-2 mt-2 justify-center sm:justify-start">
              <a
                href="https://play.google.com/store/apps/details?id=br.unip.secretariaonlineunip&hl=pt"
                title="Faça o download do aplicativo oficial da UNIP no Google Play"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://unip.br/assets/img/google-play.svg"
                  alt="Logo do Google Play"
                  width="80"
                  height="24"
                  loading="lazy"
                />
              </a>
              <a
                href="https://itunes.apple.com/br/app/unip/id1263211423?mt=8"
                title="Faça o download do aplicativo oficial da UNIP na App Store"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://unip.br/assets/img/app-store.svg"
                  alt="Logo da App Store"
                  width="80"
                  height="27"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <small className="font-light">Redes sociais da UNIP</small>
            <br />
            <div className="flex gap-2 mt-2 justify-center sm:justify-start">
              <a
                href="https://www.facebook.com/UNIPOficial"
                title="Siga a UNIP no Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80"
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  viewBox="0 0 448 512"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 fill-current"
                >
                  <path d="M400 32H48A48 48 0 0 0 0 80v352a48 48 0 0 0 48 48h137.25V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.27c-30.81 0-40.42 19.12-40.42 38.73V256h68.78l-11 71.69h-57.78V480H400a48 48 0 0 0 48-48V80a48 48 0 0 0-48-48z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/school/unip/"
                title="Siga a UNIP no Linkedin"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80"
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="w-7 h-7 fill-current"
                >
                  <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/_unipoficial/"
                title="Siga a UNIP no Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80"
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="w-7 h-7 fill-current"
                >
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@_unipoficial"
                title="TikTok da UNIP"
                rel="noopener noreferrer"
                target="_blank"
                className="hover:opacity-80"
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-7 h-7 fill-current"
                >
                  <path d="M21,2H3A1,1,0,0,0,2,3V21a1,1,0,0,0,1,1H21a1,1,0,0,0,1-1V3A1,1,0,0,0,21,2Zm-3.281,8.725h0c-.109.011-.219.016-.328.017A3.571,3.571,0,0,1,14.4,9.129v5.493a4.061,4.061,0,1,1-4.06-4.06c.085,0,.167.008.251.013v2a2.067,2.067,0,1,0-.251,4.119A2.123,2.123,0,0,0,12.5,14.649l.02-9.331h1.914A3.564,3.564,0,0,0,17.719,8.5Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/UNIPoficial"
                title="Inscreva-se no canal da UNIP no YouTube"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80"
              >
                <svg
                  role="img"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 576 512"
                  className="w-7 h-7 fill-current"
                >
                  <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-6 mt-4 md:mt-0">
            <p className="text-center lg:text-right">
              <Phone className="inline w-4 h-4 mr-1" />
              <a
                href="tel:08000109000"
                title="Ligar para 0800 010 9000"
                className="font-normal text-lg hover:underline"
              >
                0800 010 9000
              </a>
              <br className="block sm:hidden" />
              <span className="ml-3">
                <svg
                  role="img"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="inline w-4 h-4 mb-1 fill-success"
                >
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
                <a
                  href="https://api.whatsapp.com/send?1=pt_BR&phone=5511943035000"
                  title="Falar com a UNIP pelo WhatsApp (11) 94303-5000"
                  className="font-normal text-lg hover:underline ml-1"
                >
                  (11) 94303-5000
                </a>
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer Links Section */}
      <section className="mt-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Estude na UNIP */}
            <div>
              <h3 className="text-xl text-accent font-normal mb-3">Estude na UNIP</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.unip.br/cursos/graduacao/index.aspx"
                    title="Cursos de Graduação da UNIP"
                    className="hover:underline"
                  >
                    Cursos de Graduação
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.posunip.com.br"
                    title="Confira os Cursos de Especialização e MBA da UNIP"
                    rel="noopener noreferrer"
                    target="_blank"
                    className="hover:underline"
                  >
                    Cursos de Especialização e MBA
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/cursos/pos_graduacao/strictosensu/index.aspx"
                    title="Confira os Programas de Mestrado e Doutorado da UNIP"
                    className="hover:underline"
                  >
                    Programas de Mestrado e Doutorado
                  </a>
                </li>
              </ul>
            </div>

            {/* Vestibular da UNIP */}
            <div>
              <h3 className="text-xl text-accent font-normal mb-3">Vestibular da UNIP</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.unip.br/inscricoes"
                    title="Faça sua inscrição no vestibular da UNIP"
                    className="hover:underline"
                  >
                    Inscreva-se no Vestibular
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/enem"
                    title="Use sua nota do ENEM"
                    className="hover:underline"
                  >
                    Use sua nota do ENEM
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/transferenciaimediata"
                    title="Venha para a UNIP - Transferência Imediata"
                    className="hover:underline"
                  >
                    Transferência Imediata
                  </a>
                </li>
                <li>
                  <a
                    href="https://sec7.unip.br/segunda-graduacao-inicio"
                    title="Faça sua Segunda Graduação na UNIP"
                    className="hover:underline"
                  >
                    Segunda Graduação
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/aunipinvesteemvoce"
                    title="Confira as oportunidades de bolsas e descontos para estudar na UNIP"
                    className="hover:underline"
                  >
                    Bolsas e Descontos
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/regulamentos"
                    title="Confira os regulamentos do vestibular da UNIP"
                    className="hover:underline"
                  >
                    Regulamentos
                  </a>
                </li>
                <li>
                  <a
                    href="./inscricao/central-candidato"
                    title="Vestibular - Área do(a) Candidato"
                    className="hover:underline"
                  >
                    Área do(a) Candidato(a)
                  </a>
                </li>
              </ul>
            </div>

            {/* Links úteis */}
            <div>
              <h3 className="text-xl text-accent font-normal mb-3">Links úteis</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.unip.br/atendimento"
                    title="Fale Conosco - Atendimento UNIP"
                    className="hover:underline"
                  >
                    Atendimento
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/universidade/localidades"
                    title="Confira a UNIP mais próxima de você"
                    className="hover:underline"
                  >
                    Localidades
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/aluno"
                    title="Acesse a área do(a) aluno(a) da UNIP"
                    className="hover:underline"
                  >
                    Área do(a) Aluno(a)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/aluno/diploma-digital/"
                    title="Diploma Digital UNIP"
                    className="hover:underline"
                  >
                    Diploma Digital
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/servicos/aluno/diploma.aspx"
                    title="Registro de Diplomas UNIP"
                    className="hover:underline"
                  >
                    Registro de Diplomas
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unip.br/universidade/mapa.aspx"
                    title="Acesse o mapa do site da UNIP"
                    className="hover:underline"
                  >
                    Mapa do site
                  </a>
                </li>
              </ul>
            </div>

            {/* e-MEC Logo */}
            <div>
              <a
                href="https://emec.mec.gov.br/emec/consulta-cadastro/detalhamento/d96957f455f6405d14c6542552b0f6eb/MzIy"
                title="Ir para o site do e-MEC"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://unip.br/assets/img/e-mec-rodape.png"
                  className="w-full max-w-[235px]"
                  alt="e-MEC Logo"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Copyright Section */}
      <section className="bg-primary/30 mt-6 pt-4 pb-4">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-primary-foreground/70 text-sm">
              <em>Copyright</em> © 1997-<span id="spnAnoAtual">2025</span> UNIP - Universidade
              Paulista. Todos os direitos reservados.{" "}
              <a
                href="https://unip.br/universidade/politica-privacidade.aspx"
                title="Confira a Política de Privacidade e Termos de Uso da UNIP"
                className="hover:underline"
              >
                Política de Privacidade e Termos de Uso.
              </a>
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
};
