import './Titulo.css';
import { useState } from 'react';

function Titulo() {

    const [open, setOpen] = useState(false);
    
    return (
        
        <div className='titulo'>
            <div className='nav-container'>
                <nav className='conteudonav-container'>
                    <button className='botao-nav btn btn-outline-dark' onClick={() => 
                        setOpen(!open)
                    }><img src='./icon-nav-bar.png' alt='navigation' style={{width: "40px"}}></img></button>

                    {open && (
                        <ul className='nav-options'>
                            <li>WhatsApp</li>
                            <li>Instagram</li>
                            <li>Facebook</li>
                        </ul>
                    )}
                </nav>
            </div>
            <div className='titulo-container'>
                <h1>Exemplo de titulo e página aqui</h1>
            </div>

            <div className='direita'>
                
            </div>
        </div>
    );
}

export default Titulo;