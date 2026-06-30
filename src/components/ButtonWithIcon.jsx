import {ChevronRight} from "lucide-react";

function ButtonWithIcon ({title, onClick, icon, variant = "primary"}) {
    return (
        <button
        className={`button ${variant}`}
        onClick={onClick}
        >
            <span>{title}</span>
            {icon}
        </button>
    );
};

export default ButtonWithIcon;