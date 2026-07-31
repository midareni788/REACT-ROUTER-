import { Link } from "react-router-dom"

function Karyawan() {
    return(
        <div>
            <h1>Halaman Karyawan</h1>
            <p>Ini adalah Halaman Data Karyawan</p>

            <ul>
                <li>
                    Alin
                    {' - '}
                    <Link to="/karyawan/1">
                        Lihat Detail
                    </Link>
                </li>

                <li>
                    Aiys
                    {' - '}
                    <Link to="/karyawan/2">
                        Lihat Ditail
                    </Link>
                </li>

                <li>
                    Afi
                    {' - '}
                    <Link to="/karyawan/3">
                        Lihat Detail
                    </Link>
                </li>
            </ul>
        </div>
    )
}

export default Karyawan