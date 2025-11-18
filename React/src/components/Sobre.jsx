export default function Sobre() {
    return (
        <section id="sobre" className="sobre">
            <div className="container sobre__conteudo">
                <header className="sobre__cabeca">
                    <span className="eyebrow">Quem sou</span>
                    <h2 className="sobre__titulo">Sobre mim</h2>
                </header>
                <div className="sobre__texto">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem culpa facilis cum, recusandae odit dolor earum quo sequi aliquam, itaque tenetur nemo rem officiis ipsum iste tempora at iure enim.
                </div>
                <ul className="sobre__infos">
                    <li><span><strong>Foco</strong><p>Front-end - React</p></span></li>
                    <li><span><strong>Local</strong><p>Brasil - Remoto / Presencial</p></span></li>
                    <li><span><strong>Stack</strong><p>HTML, CSS, JS, React </p></span></li>
                    <li><span><strong>Estudando</strong><p>Acessibilidade e UI</p></span></li>

                </ul>
            </div>
        </section>
    );
}