import { ChevronLeft } from "lucide-react";
import {useNavigate} from "react-router-dom";

function BackButton(){
    const navigate = useNavigate();

    return(
        <button 
        className="back-btn"
        onClick={() => navigate(-1)}>
        
            <ChevronLeft size={22} />
        </button>
    );
}

export default BackButton;