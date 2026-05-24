import { Link } from 'react-router';

export default function NavBar() {
    return (
<ul className="nav nav-tabs">
  <li className="nav-item">
    <Link className="nav-link" aria-current="page" to="/">Home</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" aria-current="page" to="/Prodotti">Prodotti</Link>
  </li>
  <li className="nav-item">
    <Link className="nav-link" aria-current="page" to="/Carrello">Carrello</Link>
  </li>
  <li className="nav-item dropdown">
    <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false">Dropdown</a>
    <ul className="dropdown-menu">
      <li><a className="dropdown-item" href="#">Action</a></li>
      <li><a className="dropdown-item" href="#">Another action</a></li>
      <li><a className="dropdown-item" href="#">Something else here</a></li>
      <li><hr className="dropdown-divider"></hr> </li>
      <li><a className="dropdown-item" href="#">Separated link</a></li>
    </ul>
  </li>
</ul>
    );
}