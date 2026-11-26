

function Intro(){

const specs = [
    { value: '6,3', label: 'Display Super Retina XDR', color: 'text-primary'},
    { value: 'A18 Pro', label: 'Chip mais rápido', color: 'text-warning'},
    { value: '48MP', label: 'Sistema da câmera', color: 'text-primary'},
    { value: '29h', label: 'Bateria', color: 'text-warning'}
]

    return(
        <section className= "section_intro py-5 px-2">
            <div className="div_intro container m-auto text-center">
                <h1>Iphone 17 Pro</h1>
                <p className="p1">Titânio, tão Leve, tão forte, tão Pro!</p>
                <p className="p2">O design mais refinado que já criamos. Titânio de grau astroespacial. Chip A18 Pro. Sistemas de câmera Pro revolucionário</p>
            </div>

            <div className="div2_intro">
                <button className="b1">Compre agora</button>
                <button className="b2">Saiba mais</button>
            </div>

            <div className="container my-4">
                <div className="row text-center g-3">
                    {specs.map((spec, index) => (
                        <div key={index} className="col-12 col-sm-6 col-lg-3">
                            <div className="bg-dark text-light p-4 rounded-3 h-100">
                                <h4 className={`${spec.color} fw-bold mb-2`}>{spec.value}</h4>
                                <p className="pspec small mb-0">{spec.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Intro;