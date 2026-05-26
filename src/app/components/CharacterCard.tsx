// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcelo Fort Muñoz

'use client';

import Link from "next/link";
import "./CharacterCard.css";

type Props = { character: any };

export const CharacterCard = (entrada: Props) =>
{

    return (
        <div className={"Tarjeta"}>
            <Link href={`/character/${entrada.character.id}`}>
                <div className={"contenidos"}>
                    {entrada.character.image &&
                        <img src={entrada.character.image} alt={"Imagen del personaje: " + entrada.character.name}/>}
                    <br/>
                    <div>
                        <h3>Nombre: {entrada.character.name}</h3>
                    </div>
                    <div>
                    <p>Estado: {entrada.character.status}</p>
                        <p>Genero: {entrada.character.gender}</p>
                    </div>
                </div>
            </Link>
        </div>
    );
};

