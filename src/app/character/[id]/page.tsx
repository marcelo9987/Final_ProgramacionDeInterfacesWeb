// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcelo Fort Muñoz

'use client';
import {useEffect, useState} from "react";
import {Character} from "@/types/Character";
import {obtenerPersonaje} from "@/lib/api/character";
import {useParams} from "next/navigation";


const paginaIndividual = () =>{

    const params = useParams();
    if (!params.id || params.id.length === 0) {
        return (
            <div className="album-page">
                <h1>¡¡ERROR!!: Personaje no especificado</h1>
            </div>
        );
    }


    const [personaje, setPersonaje] = useState<Character | null>();

    const [error, setError] = useState(false);
    const [cargando, setCargando] = useState(true);


    useEffect(() =>
    {
        setCargando(true);
        setError(false);

        obtenerPersonajeEspecifico(decodeURIComponent(params.id as string)).catch(() =>
            {
                setError(true);
            }
        ).finally(() =>
        {
            setCargando(false);
        });

    } , [params.id]);

    const obtenerPersonajeEspecifico = async (id:string) =>
    {
        const res = (await obtenerPersonaje(id)).results[0]
        setPersonaje(res!==null?res:null);
    }



    return (
        <div>
            {error && <p>¡No se encontró el personaje!</p>}
            {!error && cargando && <p>Cargando...</p>}
            {!error && !cargando && personaje &&
                <div>

                    <p>Nombre: {personaje.name}</p>
                    <p>Genero: {personaje.gender}</p>
                    <p>Estado: {personaje.status}</p>
                    <p>Especie: {personaje.species}</p>
                    <p>ID: {personaje.id}</p>
                    <p>Origen: {personaje.origin.name}</p>
                    <p>Location: {personaje.location.name}</p>
                </div>
            }
        </div>
    )

}
export  default  paginaIndividual;

