
import {Link} from 'react-router-dom'
import App from '../App'

export default function Navbar() {
    return (
        <div>
            <div>
                <Link>logo</Link>
                <ul className='list'>
                    <h2>Iskandar</h2>
                    <li><Link to="/home">home</Link></li>
                    <li><Link to="/about">about</Link></li>
                    <li><Link to="/praduvt">praduct</Link></li>
                    <li><Link to="/servise">servise</Link></li>
                    <li><Link to="/cantact">Cantact</Link></li>
                </ul>
            </div>
        </div>
    )
}
