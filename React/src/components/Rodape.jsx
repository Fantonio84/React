export default function Rodape() {
    const anoAtual = new Date().getFullYear();
    return (
        <footer className="rodape">
            <div className="container rodape__conteudo">
                <p className="rodape__texto">
                    {anoAtual} <strong>Felipe dos Santos Antonio</strong>.
                    Todos os direitos reservados.
                </p>

                <ul className="rodape__links">
                    <li>
                        <a href="https://github.com/fantonio84" target="_blank" rel="noopener noreferrer">
                            Github</a>
                    </li>
                    <li>
                        <a href="https://www.linkedin.com/in/felipe-antonio84/" target="_blank" rel="noopener noreferrer">
                            Linkedin</a>
                    </li>

                </ul>
            </div>

        </footer>
    )
}