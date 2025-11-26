import './Formulario.css';
import { useState } from 'react';

function Formulario() {
    const [ step, setStep ] = useState(1);
    const [loading, setLoading] = useState(false);
    const [confirmado, setConfirmado] = useState(false);


    const handleNext = (e) => {
        e.preventDefault();
        setStep(step + 1);
    }

    function handleAgendar(e) {
        e.preventDefault();

        setLoading(true); //ativa tela carregamento

        setTimeout(() => {
            setLoading(false);
            setConfirmado(true); //vai para tela final
        }, 5000);
    }

    if (loading) {
        return (
        <div className="tela-loading">
            <img src="/hair-styling2.gif" alt="carregando..." />
            <p>Processando seu agendamento...</p>
        </div>
        );
    }

    if (confirmado) {
        return (
        <div className="tela-final">
            <h2>Agendamento concluído!</h2>
            <p>Obrigado por enviar seus dados 🎉</p>
        </div>
        );
    }
    
    return (
        <div className="formulario">
            <h2>Titulo de Formulário aqui</h2>
            <form className='form-container' onSubmit={handleAgendar} >
                {step >= 1 && (
                    <div>
                        <input placeholder='Seu nome'></input>
                        { step === 1 && (
                            <button className='botao-confirmar btn btn-outline-dark' onClick={handleNext} >Confirmar</button>
                        )}
                    </div>
                )}
                
                {step >= 2 && (
                    <div>
                        <input placeholder='Telefone para contato'></input>
                        { step === 2 && (
                            <button className='botao-confirmar btn btn-outline-dark' onClick={handleNext} >Confirmar</button>
                        )}
                    </div>
                )}

                {step >= 3 && (
                    <div>
                        <select>
                            <option value="" disabled selected>Selecione o serviço desejado</option>
                            <optgroup label='Estética Básica'>
                                <option>Opção 1</option>
                                <option>Opção 2</option>
                                <option>Opção 3</option>
                            </optgroup>
                        </select>
                        { step === 3 && (
                            <button className='botao-confirmar btn btn-outline-dark' onClick={handleNext} >Confirmar</button>
                        )}
                    </div>
                )}
                
                {step >= 4 && (
                    <div>
                        <input placeholder="Horario" type='date' />
                    </div>
                )}

                {/* Botão enviar aparece só no último passo */}
                {step === 4 && (
                    <button type='submit' className="botao-finalizar-form btn btn-light">
                        <img src="/brilho.gif" alt='loading' style={{ width: "42px"}}></img>
                        Enviar</button>
                )}
            </form>
        </div>
    );
}

export default Formulario;