
    
/*
 * Tipos de personaje y Queries para el programa y las consultas
    Copyright (C) 2026 Marcelo Fort Muñoz

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/
    export type Character = {
    id: number,
    "name": string,
    "status": string,
    "species": string,
    "type": string,
    "gender": string,
    "origin": {
        "name": string,
        "url": string
    },
    "location": {
        "name": string,
        "url": string
    },
    "image": string,
    "episode": string[],
    "url": string,
    "created": string
}

export type DatosQuery=  {
    "count": number,
    "pages": number,
    "next": string | null,
    "prev": null | string
    }

export type ResultadosQuery = {
    info: DatosQuery,
    results: Character[]
}
