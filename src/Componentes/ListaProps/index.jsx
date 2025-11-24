import { useState, useMemo } from 'react';
import { formatMoney } from '../../Helpers/formatMoney';
import './styles.css';

function ListaProps({ allProps }) {

    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: 'asc'
    });

    const handleSort = (columnKey) => {
        setSortConfig((prev) => ({
            key: columnKey,
            direction:
                prev.key === columnKey && prev.direction === 'asc'
                    ? 'desc'
                    : 'asc'
        }));
    };

    const sortedProps = useMemo(() => {
        if (!sortConfig.key) return allProps;

        const sorted = [...allProps];

        sorted.sort((a, b) => {
            let valA, valB;

            switch (sortConfig.key) {
                case 'precio':
                    valA = Number(a.operacion?.[0]?.precios?.[0]?.precio) || 0;
                    valB = Number(b.operacion?.[0]?.precios?.[0]?.precio) || 0;
                    break;

                case 'ambientes':
                    valA = a.ambientes || 0;
                    valB = b.ambientes || 0;
                    break;

                case 'dormitorios':
                    valA = a.dormitorios || 0;
                    valB = b.dormitorios || 0;
                    break;

                case 'supTotal':
                    valA = a.supTotal || 0;
                    valB = b.supTotal || 0;
                    break;

                default:
                    return 0;
            }

            if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        return sorted;
    }, [allProps, sortConfig]);


    return (
        <table className="tabla-props">
            <thead>
                <tr>
                    <th>OP</th>
                    <th>Título</th>
                    <th>Direcc</th>
                    <th>Barrio</th>

                    {/* Hace clic y ordena */}
                    <th onClick={() => handleSort('precio')} className="sortable">
                        Precio {sortConfig.key === 'precio' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                    </th>

                    <th onClick={() => handleSort('ambientes')} className="sortable">
                        Amb {sortConfig.key === 'ambientes' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                    </th>

                    <th onClick={() => handleSort('dormitorios')} className="sortable">
                        Hab {sortConfig.key === 'dormitorios' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                    </th>

                    <th>Baños</th>

                    <th onClick={() => handleSort('supTotal')} className="sortable">
                        Sup.Tot {sortConfig.key === 'supTotal' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
                    </th>

                    <th>Tipo</th>
                    <th>Dispos</th>
                    <th>Coch</th>
                </tr>
            </thead>

            <tbody>
                {sortedProps?.map((p) => {
                    const oper = p.operacion?.[0];
                    const precio = oper?.precios?.[0];

                    return (
                        <tr key={p.id}>
                            <td>{oper?.operacion}</td>
                            <td>{p.tituloPublicacion}</td>
                            <td>{p.direccion}</td>
                            <td>{p.ubicacion?.barrio}</td>
                            <td>{precio?.moneda}{formatMoney(precio?.precio)}</td>
                            <td>{p.ambientes}</td>
                            <td>{p.dormitorios}</td>
                            <td>{p.baños}</td>
                            <td>{p.supTotal}</td>
                            <td>{p.tipo?.nombre}</td>
                            <td>{p.disposicion}</td>
                            <td>{p.cantCocheras}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}

export default ListaProps;
