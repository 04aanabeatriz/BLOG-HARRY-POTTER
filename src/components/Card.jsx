import Image from "next/image";

export default function Card({ imagem, titulo, texto }) {
  return (
    <article className="card">

      <div className="card-image">

        <Image
          src={imagem}
          alt={titulo}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
        />

      </div>

      <div className="card-content">

        <h3>{titulo}</h3>

        <p>{texto}</p>

      </div>

    </article>
  );
}