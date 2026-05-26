// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcelo Fort Muñoz

import "./Paginador.css"
const Paginador = ({haySiguiente,hayPrevio,page, count,setPage}: {
    haySiguiente: boolean,
    hayPrevio: boolean,
    page: number,
    count:number ,
    setPage: (page: number) => void
}) => {

    const setPag1 = () =>
    {
        setPage(1);
    }
    const setPag2 = () =>
    {
        setPage(2);
    }
    const setPag3 = () =>
    {
        setPage(3);
    }
    const setPagN_2 = () =>
    {
        setPage(Math.floor(count/20)-1);
    }
    const setPagN_1 = () =>
    {
        setPage(Math.floor(count/20));
    }
    const setPagN = () =>
    {
        setPage(Math.floor(count/20)+1);
    }

    return(
        <div className="Contenido">
            {hayPrevio && <div onClick={()=>{
                setPage(page-1);
            }}><p>{"<"}</p></div>}
            <button onClick={setPag1}>
                <h2>1</h2>
            </button>
            <button onClick={setPag2}>
                <h2>2</h2>
            </button>
            <button onClick={setPag3}>
                <h2>3</h2>
            </button>


            <h2>{page}</h2>

            <button onClick={setPagN_2}>
                <h2>{Math.floor(count/20) - 1}</h2>
            </button>
            <button onClick={setPagN_1}>
                <h2>{Math.floor(count/20) }</h2>
            </button>
            <button onClick={setPagN}>
                <h2>{Math.floor(count/20)+1}</h2>
            </button>

            {haySiguiente && <div onClick={()=>{
                setPage(page+1);
            }}><p>{">"}</p></div>}
        </div>
    )
}


export default Paginador;

