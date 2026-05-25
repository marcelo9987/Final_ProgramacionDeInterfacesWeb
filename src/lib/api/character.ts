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
