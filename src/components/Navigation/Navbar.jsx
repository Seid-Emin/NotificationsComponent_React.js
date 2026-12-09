import Notifications from '../../containers/Notifications/Notifications';

import './Navbar.css';

const Navbar = () => {
    return (
        <nav>
            <div className="nav-wrapper LightBlue">
                <div className="brand-logo center Position">Logo</div>
                <Notifications />
            </div>
        </nav>
    );
};

export default Navbar;
