

function Highlight(){


    return(
        <section id="design" className="container">
            <div>
                <h2>Design Revolucionário</h2>
                <p>Cada detalhe foi pensado para criar a melhor experiência</p>
            </div>
            
            <div className="div_hl">
                <div className="section_1 bg-dark">
                    <img src="/titanium-design.jpg" alt="iphone-titanium"></img>
                    <h3>Titânio Premium</h3>
                    <p className="text-start">Estrutura de titânio em grau astroespacial. O smartphone mais forte e leve.</p>
                </div>

                <div className="section_1 bg-dark">
                    <img src="/ios-features.jpg" alt="ios-features"></img>
                    <h3>iOS 26</h3>
                    <p className="text-start">O sistema operacional mais avançado do mundo com IA integrada</p>
                </div>
            </div>

            <div className="section_2 bg-dark" id="performance">
                <h3>A19 Pro</h3>
                <p>O chip mais poderoso em um smartphone</p>
                <img src="/chip-a18-pro.jpg" alt="chip-a18"></img>

                <ul id="camera" >
                    <li>CPU 20% mais rápida</li>
                    <li>GPU 25% mais eficiente</li>
                    <li>Neutral engine com 16 núcleos</li>
                    <li>Ray Tracing acelerado por hardware</li>
                </ul>
            </div>

            <div className="section_3 container">
                <h3>Sistema de câmera Pro avançado</h3>
                
                <div className="camera row" >

                    <div className="camera1 bg-dark">
                        <h4 className="text-primary">48MP</h4>
                        <h5>Principal</h5>
                        <p>Sensor quad-pixel com foco automático</p>
                    </div>
                    <div className="camera2 bg-dark">
                        <h4 className="text-warning">12MP</h4>
                        <h5>Ultra Wide</h5>
                        <p>Campo de visão de 120 graus com modo noturno</p>
                    </div>
                    <div className="camera3 bg-dark">
                        <h4 className="text-primary">12MP</h4>
                        <h5>Telefoto 5x</h5>
                        <p>Zoom óptico de 5x com estabilização</p>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Highlight;