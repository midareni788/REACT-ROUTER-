import { Link } from "react-router-dom";
import "./SemuaKaryawan.css";

const data = [
    {
        id:1,
        nama:"Alin",
        jabatan:"Frontend Developer"
    },
    {
        id:2,
        nama:"Deby",
        jabatan:"Backend Developer"
    },
    {
        id:3,
        nama:"Deswita",
        jabatan:"UI/UX Designer"
    }
]

function SemuaKaryawan(){

    return(

        <div className="container">

            <h1>Data Karyawan</h1>

            <div className="card-container">

                {
                    data.map((item)=>(

                        <div
                            className="card"
                            key={item.id}
                        >

                            <h2>{item.nama}</h2>

                            <p>{item.jabatan}</p>

                            <Link
                                to={`/karyawan/${item.id}`}
                            >
                                Lihat Detail
                            </Link>

                        </div>

                    ))
                }

            </div>

        </div>

    )

}

export default SemuaKaryawan