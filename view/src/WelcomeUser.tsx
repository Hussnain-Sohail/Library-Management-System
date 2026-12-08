import { Link } from "react-router-dom"
import styles from "./css/WelcomeUser.module.css"

function WelcomeUser() {
    return (
        <div id={styles.root}>
            <div id={styles.bodyWelcome}>

                <h1>Welcome</h1>
                <h1>To My Library</h1>
                <h1>Please Select</h1>


                <Link to='/user/signup'>
                    <button>
                        SignUp
                    </button>
                </Link>
                <Link to='/user/login'>
                    <button>
                        Log In
                    </button>
                </Link>

            </div>
        </div>
    );
}
export default WelcomeUser;