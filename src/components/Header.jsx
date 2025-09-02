import { Filters } from "./Filters";

export function Header(){
    return(
        <header>
            <div className="flex flex-row gap-5">
                <img src="src\img\logo-letras-en-blanco.png" alt="" />
                <input type="text" className="bg-white max-h-10" />
                <div className="flex flex-row gap-5">
                    <img className="max-h-10"
                     src="https://resizer.glanacion.com/resizer/v2/U5SE7L2DWRCV7JWVQHMVSOARXE.jpg?auth=118965a2e5344b2e8f9baa30519d4afcbb0240978456c2e6a6c099d76b43946d&width=780&height=520&quality=70&smart=true" alt="" />
                    <p>Descargar la app <br/>
                        quiero y retruco</p>
                </div>
                <div className="flex flex-row gap-5">
                    <img src="" alt="" />
                    <ul>
                        <li>a</li>
                        <li>b</li>
                        <li>c</li>
                    </ul>
                </div>
                <a href="">usuario</a>
            </div>
            <div className="flex flex-row gap-5">
                <div>
                    <ul>
                        <li>a</li>
                        <li>b</li>
                        <li>c</li>
                    </ul>
                </div>
                <a href="">Ofertas del Dia</a>
                <a href="">Servicios al Cliente</a>
                <a href="">Devoluciones</a>
                <a href="">Vender</a>
            </div>
            <Filters/>
        </header>
    )
}