import { Link } from "react-router-dom"
import { useContext } from "react"

import styles from "./navbar.module.css"
import Logo from "../../assets/img/logo.png"

/*Context*/
import { Context } from "../../context/UserContext"

function Navbar() {
  const { authenticated, logout } = useContext(Context)

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbar_logo}>
        <img src={Logo} alt="Get a Pet" />
        <h2>Get a Pet</h2>
      </div>

      <ul>
        <li>
          <Link to="/">Adotar</Link>
        </li>

        {authenticated ? (
          <>
           <li className={styles.buttonProfile}> <Link to = '/pet/mypets'>Meus Pets</Link> </li>
          <li className={styles.buttonProfile}> <Link to = '/user/profile'>Perfil</Link> </li>
        
          <li className= {styles.logout} onClick={logout}>Sair</li>
          </>
        ) 
        
          :(
            <>
            <li>
              <Link to="/login">Entrar</Link>
            </li>
            <li>
              <Link to="/register">Cadastrar</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
