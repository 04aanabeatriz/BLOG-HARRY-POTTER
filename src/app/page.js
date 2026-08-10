import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

import Harry from "@/images/harry 2.png";
import Hermione from "@/images/hermione.png";
import Ron from "@/images/ron.png";

export default function Home() {
  return (
    <>
      <Header />

      <main>

        <section id="inicio" className="hero">

          <div className="hero-content">

            <span className="hero-small">
              ✦ THE WIZARDING WORLD ✦
            </span>

            <h1>
              Bem-vindo a
              <strong> Hogwarts</strong>
            </h1>

            <p>
              Entre em um mundo de magia, mistérios,
              amizades e aventuras.
            </p>

            <a href="#historia" className="hero-button">
              CONHECER HOGWARTS
            </a>

          </div>

        </section>


        <section id="historia" className="historia">

          <span className="section-label">
            O MUNDO MÁGICO
          </span>

          <h2>
            A História de Harry Potter
          </h2>

          <div className="line"></div>

          <p>
            Harry Potter é um jovem que descobre aos onze
            anos que é um bruxo e que possui um lugar no
            mundo mágico.
          </p>

          <p>
            Ao chegar a Hogwarts, Harry conhece Hermione
            Granger e Ron Weasley. Os três se tornam grandes
            amigos e vivem diversas aventuras juntos.
          </p>

          <p>
            Durante sua jornada, Harry precisa enfrentar
            Lord Voldemort e descobrir mais sobre seu próprio
            passado.
          </p>

        </section>


        <section id="personagens" className="personagens">

          <div className="section-title">

            <span className="section-label">
              PERSONAGENS
            </span>

            <h2>
              Os protagonistas
            </h2>

          </div>


          <div className="cards">

            <Card
              imagem={Harry}
              titulo="Harry Potter"
              texto="O menino que sobreviveu e o protagonista da história."
            />

            <Card
              imagem={Hermione}
              titulo="Hermione Granger"
              texto="Inteligente, determinada e uma grande amiga."
            />

            <Card
              imagem={Ron}
              titulo="Ron Weasley"
              texto="Leal, divertido e companheiro de Harry."
            />

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}