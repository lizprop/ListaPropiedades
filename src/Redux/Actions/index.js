
import axios from "axios";
import { normalizaProps } from "../../Helpers/normalizaProps";
import { GET_PROPS } from "./actionsType";


const API_KEY = process.env.REACT_APP_API_KEY;
const URL = process.env.REACT_APP_API_URL;

//trae props
export const getProps = (operacion, tipoPropiedad, precioMin, precioMax, ambientes, barrios) => { console.log("tipoProp:", tipoPropiedad)
    return async function (dispatch) {
        try {
            let propiedades = [];
            let fetchedCount = 0;
            let currentOffset = 0;
            const fetchLimit = 20; // Máximo que puede traer la API en una sola llamada

            // Recuperar todas las propiedades disponibles desde la API
            do {
                const resp = await axios.get(`${URL}&limit=${fetchLimit}&offset=${currentOffset}&key=${API_KEY}`);
                const fetchedProps = normalizaProps(resp.data.objects);
                propiedades = [...propiedades, ...fetchedProps];
                fetchedCount = fetchedProps.length;
                currentOffset += fetchLimit;
            } while (fetchedCount === fetchLimit);

            // Aplicar filtros
            //operación
            if (operacion && operacion !== 'Todas') {
                propiedades = propiedades.filter((p) =>
                    p.operacion.some((item) => item.operacion === operacion)
                );
            }
            //tipo propiedad
            if (tipoPropiedad && tipoPropiedad.length > 0 && tipoPropiedad !== "Todas") {
                propiedades = propiedades.filter((p) => 
                    tipoPropiedad.includes(p.tipo.nombre)
                );
            }
            //precio min y max
            if (precioMin || precioMax) {
                const precioMinNum = precioMin ? Number(precioMin) : 0;
                const precioMaxNum = precioMax ? Number(precioMax) : Infinity;

                propiedades = propiedades.filter((p) =>
                    p.operacion.some((item) =>
                        item.precios.some((precio) => {
                            const precioValor = Number(precio.precio);
                            return precioValor >= precioMinNum && precioValor <= precioMaxNum;
                        })
                    )
                );
            }
            //amb
            if (ambientes && ambientes !== 'mas') {
                propiedades = propiedades.filter((p) => p.ambientes === Number(ambientes));
            }
            if (ambientes && ambientes === 'mas') {
                propiedades = propiedades.filter((p) => p.ambientes >= 5);
            }
            //barrio
            if (barrios && Array.isArray(barrios) && barrios.length > 0) {
                propiedades = propiedades.filter((p) =>
                    barrios.includes(p.ubicacion?.barrio)
                );
            }

            // 👉 Invertir el orden para que se muestren las últimas primero
            propiedades = propiedades.reverse();

            dispatch({ type: GET_PROPS, payload: propiedades });

        } catch (error) {
            console.log(error);
        }
    }
};