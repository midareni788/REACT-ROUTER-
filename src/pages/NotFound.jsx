import {Link} from "react-router-dom";
import "./NotFound.css";

function NotFound(){

    return(

        <div>
            
            <h1>404</h1>

            <h2>Halaman Tidak Ditemukana</h2>

            <p>
                Maaf, halaman yang kamu cari tidak tersedia
            </p>

            <Link
                to="/"
                className="btn-home"
            >
                Kembali ke Home
            </Link>
        </div>
    )
}

export default NotFound