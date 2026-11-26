import { useState } from "react";


function Color(){

    const colors = [
    { id: 'blue', name: 'Titânio Azul', image: '/iphone-blue.jpg', color: '#2563eb' },
    { id: 'silver', name: 'Titânio Natural', image: '/iphone-silver.jpg', color: '#a8a8a8' },
    { id: 'orange', name: 'Titânio Laranja', image: '/iphone-orange.jpg', color: '#f97316' }
];

const models = [
    { name: 'Pro Max', screen: '6.9 polegadas', storage: '256GB, 512GB ou 1TB', battery: '33h de vídeo', weight: '221g' },
    { name: 'Pro', screen: '6.3 polegadas', storage: '128GB, 256GB ou 512GB', battery: '29h de vídeo', weight: '199g' }
];

    const[selectedColor, setSelectedColor] = useState('blue')

    return(
        <section id="colors">
            <div className="color container text-center">

                <div>
                    <h2>Escolha sua cor</h2>
                    <p>Melhores e mais bonitos acabamentos em titânio</p>
                </div>

                <div className="product-wrapper">

                    <div className="color_img">
                        <img src={colors.find(color => color.id === selectedColor).image}/>
                    </div>

                    <div>
                        <div className="color_name">
                            <h3>{colors.find( color => color.id === selectedColor).name}</h3>
                        </div>
                    </div>

                </div>

                <div>
                    {colors.map((color) => (
                    <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className={`rounded-circle p-0 me-2 ${
                            selectedColor === color.id ? 'selected-color' : ''
                        }`}
                        style={{
                            width: '45px',
                            height: '45px',
                            backgroundColor: color.color
                        }}
                    >
                    </button>
                    ))}
                </div>
                
            </div>

            <div className="section_models container">
                {models.map((model) => (
                    <div className="model" key={model.name}>
                        <div className="pd">📱</div>
                        <h3 className="pd">{model.name}</h3>
                        <ul>
                            <li>Tela: {model.screen}</li>
                            <li>Armazenamento: {model.storage}</li>
                            <li>Bateria: {model.battery}</li>
                            <li>Peso: {model.weight}</li>
                        </ul>
                    </div>
                ))}
            </div>

            <div className="end">
                <button>Compre agora a partir de R$ 9.299</button>
                <p>Ou em até 12x de R$ 774,92 sem juros</p>
            </div>
        </section>
    )
}

export default Color;