/*
 *    Copyright (C) 2026 Marcelo Fort Muñoz 
 *
 *   This program is free software: you can redistribute it and/or modify
 *   it under the terms of the GNU General Public License as published by
 *   the Free Software Foundation, either version 3 of the License, or
 *   (at your option) any later version.
 *
 *   This program is distributed in the hope that it will be useful,
 *   but WITHOUT ANY WARRANTY; without even the implied warranty of
 *   MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *   GNU General Public License for more details.
 *
 *   You should have received a copy of the GNU General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import {api} from "@/lib/api/api";
import {ResultadosQuery} from "@/types/Character";

export const obtenerPersonajes = async (nombre: string | null, estado: string , genero: string, pagina: number) =>
{
    let consulta = `/character?page=${pagina!==null?pagina:0}`;
    if (nombre!==null)
    {
        consulta+=`&name=${nombre}`;
    }
    if (estado !== "Estado")
    {
        consulta+=`&status=${estado}`;
    }if ( genero !== "Genero")
    {
        consulta+=`&gender=${genero}`;
    }
    console.log(consulta)
    return (await api.get<ResultadosQuery>(consulta)).data;
}

export const obtenerPersonaje = async (id:string) =>
{

    return (await api.get<ResultadosQuery>(`/character?id=${id}`)).data;
}
