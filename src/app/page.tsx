// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcelo Fort Muñoz

"use client";
import {useEffect, useState} from "react";
import "./page.css";
import {Character, DatosQuery, ResultadosQuery} from "@/types/Character";
import {CharacterCard} from "@/app/components/CharacterCard";
import {obtenerPersonajes} from "@/lib/api/character";
import Paginador from "@/app/components/Paginador";


const Home = () =>
{
    const [datos,setDatos] = useState<DatosQuery>();
    const [personajes, setPersonajes] = useState<Array<Character>>( []);
    const [entrada, setEntrada] = useState<string>("");

    const [estado, setEstado] = useState<string>("Estado");
    const [genero, setGenero] = useState<string>("Genero");
    const [nombre, setNombre] = useState<string|null>(null);
    const [pagina, setPagina] = useState<number>(0);


    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);



    const [buscar, setBuscar] = useState<number>(0);

    const botonPulsado = () =>
    {
        if(entrada.trim()!=="")
        {
            setNombre(entrada);
        }
        else
        {
            setNombre("");
        }
        setBuscar((prev) => prev + 1);
    };
    const botonPulsadoEstado = () =>
    {
        if(estado==="Dead")
        {
            setEstado("Alive")
        }
        else if(estado==="Alive")
        {
            setEstado("Unknown")
        }
        else if(estado==="Unknown")
        {
            setEstado("Estado")
        }
        else if(estado==="Estado")
        {
            setEstado("Dead")
        }
        setBuscar((prev)=> prev+1);
    }

    const botonPulsadoGenero = () =>
    {
        if(genero==="Genero")
        {
            setGenero("Female")
        }
        else if(genero==="Female")
        {
            setGenero("Male")
        }
        else if(genero==="Male")
        {
            setGenero("Genderless")
        }
        else if(genero==="Genderless")
        {
            setGenero("Unknown")
        }
        else if(genero==="Unknown")
        {
            setGenero("Genero")
        }
        setBuscar((prev)=> prev+1);
    }

    const buscarTodos = async () =>
    {
        const res = await obtenerPersonajes(nombre, estado, genero, pagina);
        setPersonajes(res.results);
        setDatos(res.info);

    };



    useEffect(() =>
    {

        setCargando(true);
        setError(false);


        buscarTodos().catch((e) =>
        {
            console.error("Error al buscar los personajes:", e);
            setError(true);
            alert("No se han encontrado resultados con esos parámetros");
        }).finally(() =>
        {
            setCargando(false);
        });
    }, [buscar, pagina]);


    return (

        <div>
            <div>
                <h1>Rick y Morty</h1>
            </div>


            <div>
                <div>
                    <input
                        value={entrada}
                        onChange={(e) => setEntrada(e.target.value)}
                        onKeyDown={(e) =>
                        {
                            if (e.key === "Enter")
                            {
                                botonPulsado();
                            }
                        }
                        }
                        placeholder="Personaje a buscar"
                    />
                    <button
                        onClick={botonPulsado}
                    >Buscar
                    </button>
                    <button
                        onClick={botonPulsadoEstado}
                    >{estado}
                    </button>
                    <button
                        onClick={botonPulsadoGenero}
                    >{genero}
                    </button>
                </div>

                <div className={"main"}>
                    {cargando &&
                        <p>Cargando personajes...</p>
                    }

                    {
                        error &&
                        <p>Error al cargar los personajes. Por favor, inténtalo de nuevo más tarde.</p>

                    }

                    {!cargando && !error &&
                        (
                            <ol className={"tarjetas"}>
                                {[...personajes].map((personajeEspecifico: Character) =>
                                        (
                                            <CharacterCard
                                                key={personajeEspecifico.id}

                                                character={
                                                    {
                                                        name:personajeEspecifico.name
                                                        ,gender: personajeEspecifico.gender
                                                        ,id: personajeEspecifico.id
                                                        , image: personajeEspecifico.image
                                                        , status: personajeEspecifico.status
                                                    }
                                                }
                                            />
                                        ))
                                }
                            </ol>
                        )
                    }
                </div>
            </div>
            <div>
                {!cargando &&<Paginador haySiguiente={(datos!.next!==null)} count= {datos!.count} hayPrevio={datos!.prev!==null} page={pagina} setPage={setPagina}></Paginador>}
            </div>
        </div>

    )
};

export default Home;

