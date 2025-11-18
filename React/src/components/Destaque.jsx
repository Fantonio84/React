export default function Destaque() {
    return (
        <section className="destaque" id="destaque">
            <div className="container destaque__conteudo">
                <div className="destaque__texto">
                    <p className="destaque__intro">Desenvolvedor Front-end</p>
                    <h1 className="destaque__titulo">Olá, eu sou o <span className="destaque__nome">Felipe Antonio</span></h1>
                    <p className="destaque__descricao"> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Provident cupiditate error illum, quod quaerat natus quis fugiat sapiente culpa totam? Ipsam harum laboriosam hic dignissimos id vero quaerat accusantium cum?

                    </p>

                    <div className="destaque__botoes">
                        <a href="#projetos" className="botao botao--primario"> Ver projetos</a>
                        <a href="#" className="botao ">GitHub</a>
                    </div>
                </div>
                <div className="destaque__foto">
                    <img src="/profile.jpg" alt="Foto de perfil"></img>
                </div>
            </div>

        </section>
    );
}