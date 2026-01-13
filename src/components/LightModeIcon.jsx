import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "../css/index.css"

function LightModeIcon ({ style }) {
    return (
        <div className="light-mode-icon-bg" style={style}>
            <FontAwesomeIcon icon="fa-solid fa-lightbulb" color="white" />
        </div>
    )
}

export default LightModeIcon