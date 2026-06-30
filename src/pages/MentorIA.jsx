import { useState } from "react";
import { ChevronRight } from "lucide-react";
import BackButton from "../components/BackButton";
import ButtonWithIcon from "../components/ButtonWithIcon";

function MentorIA() {
    const [message, setMessage] = useState("");

    const mensagens = [
        {
            id: 1,
            texto: "Certo, vou te ajudar com isso. Escolha uma das opções abaixo ou envie sua pergunta."
        }
    ];

    return (
        <div className="mentoria-page">
            <div className="chat-container">
                <div className="chat-header">
                    <BackButton />
                    <h1>MentorIA</h1>
                </div>

                <div className="chat-messages">
                    {mensagens.map((msg) => (
                        <div key={msg.id} className="message-bot">
                            <div className="avatar"></div>
                            <div className="message-content">
                                {msg.texto}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="chat-input-area">
                    <input
                        type="text"
                        placeholder="Digite aqui..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <button className="send-btn">
                        <ChevronRight size={18} />
                    </button>
                </div>

                <div className="quick-actions">
                    <ButtonWithIcon title="O que estudar hoje?"
                        icon={<ChevronRight size={18} />}
                    />
                    <ButtonWithIcon title="Revisar meu progresso"
                        icon={<ChevronRight size={18} />}
                    />
                    <ButtonWithIcon title="Perguntar mais"
                        icon={<ChevronRight size={18} />}
                    />
                </div>
            </div>
        </div>
    );
}

export default MentorIA;
