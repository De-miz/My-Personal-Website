import './css/App.css'
import './css/index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function App() {

    return (
        <div className='main'>
            <div className='nav-side-bar'>
                <ul>
                    <li className='tab-selected pointer'>
                        <FontAwesomeIcon icon="fa-solid fa-house" /><span>Home</span>
                    </li>

                    <li className='tab-selected pointer'>
                        <FontAwesomeIcon icon="fa-solid fa-circle-question" /><span>About</span>
                    </li>

                    <li className='tab-selected pointer'>
                        <FontAwesomeIcon icon="fa-solid fa-briefcase" /><span>Portfolio</span>
                    </li>

                    <li className='tab-selected pointer'>
                        <FontAwesomeIcon icon="fa-solid fa-medal" /><span>Skills</span>
                    </li>

                    <li className='tab-selected pointer'>
                        <FontAwesomeIcon icon="fa-solid fa-screwdriver-wrench" /><span>Services</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default App
