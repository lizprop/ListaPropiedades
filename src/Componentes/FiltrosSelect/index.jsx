import React, { useState } from "react";
import './style.css';

function FiltrosSelect({
    setOperacion,
    setTipoPropiedad,
    setBarrios,
    setAmbientes,
    setPrecioMin,
    setPrecioMax,
}) {
    const operacion = ['Todas', 'Venta', 'Alquiler', 'Emprendimiento'];
    const tipoProp = [
        'Departamento', 'Casa', 'PH', 'Local',
        'Oficina', 'Cochera', 'Terreno', 'Galpón',
    ];
    const ambientes = ['1', '2', '3', '4', 'mas'];
    const barrios = [
        "Arenas Chico", "Arenas del Sur", "Arenas del Sur", "Aureal Park",
        "Barracas de San Benito", "Casonas del Harás", "Cenderos de Rumenco",
        "Centro", "Chapadmalal", "Chauvin", "Costa del Sol", "Developer Aqua",
        "Developer Park", "Don Bosco", "El Gaucho", "El Marquesado", "Guemes",
        "Harás del Mar", "La Armonía", "La Armonía", "La Cercania", "La Florida",
        "La Perla", "Las Margaritas", "Las Prunas", "Lomas De Stella Maris",
        "Los Troncos", "Macrocentro", "Marayui", "Olas Chapadmalal",
        "Piñares de Santa Clara", "Playa Chica", "Playa Grande", "Plaza España",
        "Plaza Mitre", "Rumenco", "Rumenco joven", "San Carlos", "Santa Cecilia",
        "Sierra De Los Padres", "Stella Maris", "Terminal Vieja", "Villa Primera",
        "Varese"
    ];

    // estados locales
    const [tipoPropSeleccionada, setTipoPropSeleccionada] = useState([]);
    const [localMin, setLocalMin] = useState('');
    const [localMax, setLocalMax] = useState('');
    const [barriosSeleccionados, setBarriosSeleccionados] = useState([]);
    const [barrioBusqueda, setBarrioBusqueda] = useState('');

    const onChangeTipoOp = (e) => setOperacion(e.target.value);

    const onChangeTipoProp = (e) => {
        const value = e.target.value;
        if (value !== "TipoProp" && !tipoPropSeleccionada.includes(value)) {
            const nuevos = [...tipoPropSeleccionada, value];
            setTipoPropSeleccionada(nuevos);
            setTipoPropiedad(nuevos);
        }
    };

    const onChangeAmb = (e) => setAmbientes(e.target.value);

    const seleccionarBarrio = (barrio) => {
        if (!barriosSeleccionados.includes(barrio)) {
            const nuevos = [...barriosSeleccionados, barrio];
            setBarriosSeleccionados(nuevos);
            setBarrios(nuevos);
        }
        setBarrioBusqueda("");
    };

    const eliminarTipoPropSel = (tipoP) => {
        const nuevos = tipoPropSeleccionada.filter(p => p !== tipoP);
        setTipoPropSeleccionada(nuevos);
        setTipoPropiedad(nuevos);
    };

    const eliminarBarrio = (barrio) => {
        const nuevos = barriosSeleccionados.filter(b => b !== barrio);
        setBarriosSeleccionados(nuevos);
        setBarrios(nuevos);
    };

    // aplicar rango de precios
    const aplicarRangoPrecios = () => {
        setPrecioMin(localMin);
        setPrecioMax(localMax);
    };

    // limpiar filtros completo
    const limpiarFiltros = () => {
        // limpiar selects locales
        setTipoPropSeleccionada([]);
        setBarriosSeleccionados([]);
        setLocalMin('');
        setLocalMax('');

        // limpiar padres
        setOperacion("Todas");
        setTipoPropiedad("Todas");
        setBarrios([]);
        setAmbientes("");
        setPrecioMin("");
        setPrecioMax("");
    };

    return (
        <div className="cont-filtrosSelect">

            <div className="cont-selects-filtros">

                {/* selects sin precio */}
                <div className="cont-items-noPrecio">

                    {/* tipo op */}
                    <div className="cont-op-tipoP">
                        <select onChange={onChangeTipoOp} className="select-tipoProp">
                            <option>Tipo de operación</option>
                            {operacion.map(op => (
                                <option key={op} value={op}>{op}</option>
                            ))}
                        </select>
                    </div>

                    {/* tipo prop */}
                    <div className="cont-tipo-prop">
                        <select onChange={onChangeTipoProp} className="select-tipoProp">
                            <option>Tipo de propiedad</option>
                            {tipoProp.map(prop => (
                                <option key={prop} value={prop}>{prop}</option>
                            ))}
                        </select>
                    </div>

                    {/* barrios */}
                    <div className="autocomplete-barrio">
                        <input
                            type="text"
                            className="input-barrio"
                            placeholder="Barrio..."
                            value={barrioBusqueda}
                            onChange={(e) => setBarrioBusqueda(e.target.value)}
                        />

                        {barrioBusqueda.length > 0 && (
                            <div className="lista-autocomplete">
                                {barrios
                                    .filter((b) =>
                                        b.toLowerCase().includes(barrioBusqueda.toLowerCase())
                                    )
                                    .map((b, i) => (
                                        <div
                                            key={i}
                                            className="item-autocomplete"
                                            onClick={() => seleccionarBarrio(b)}
                                        >
                                            {b}
                                        </div>
                                    ))}
                            </div>
                        )}
                    </div>


                    {/* ambientes */}
                    <div className="cont-amb">
                        <select onChange={onChangeAmb} className="select-tipoProp">
                            <option>Ambientes</option>
                            {ambientes.map(amb => (
                                <option key={amb} value={amb}>{amb}</option>
                            ))}
                        </select>
                    </div>

                </div>

                {/* precios */}
                <div className="cont-primario-precio">
                    <div className="cont-filtro-precioMaxMin">
                        <label>Precio</label>

                        <input
                            type="number"
                            value={localMin}
                            onChange={(e) => setLocalMin(e.target.value)}
                            placeholder="Desde"
                            className="input-precioMin"
                        />

                        <input
                            type="number"
                            value={localMax}
                            onChange={(e) => setLocalMax(e.target.value)}
                            placeholder="Hasta"
                            className="input-precioMin"
                        />

                        <button
                            className="btn-aplicar-precio"
                            onClick={aplicarRangoPrecios}
                        >
                            Aplicar Filtros
                        </button>

                        <button
                            className="btn-aplicar-precio"
                            onClick={limpiarFiltros}
                        >
                            Limpiar filtros
                        </button>
                    </div>
                </div>

            </div>

            <div className="cont-tipoProp-zona-elegidos">
                {/* tipoProp seleccionados */}
                {tipoPropSeleccionada.length > 0 && (
                    <div className="barrios-seleccionados">
                        {tipoPropSeleccionada.map(p => (
                            <div key={p} className="barrio-item">
                                <span>{p}</span>
                                <button
                                    onClick={() => eliminarTipoPropSel(p)}
                                    className="btn-eliminar-barrio"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* barrios seleccionados */}
                {barriosSeleccionados.length > 0 && (
                    <div className="barrios-seleccionados">
                        {barriosSeleccionados.map(b => (
                            <div key={b} className="barrio-item">
                                <span>{b}</span>
                                <button
                                    onClick={() => eliminarBarrio(b)}
                                    className="btn-eliminar-barrio"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}

export default FiltrosSelect;
