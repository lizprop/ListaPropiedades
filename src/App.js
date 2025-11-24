import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getProps } from "./Redux/Actions";
import FiltrosSelect from "./Componentes/FiltrosSelect";
import ListaProps from "./Componentes/ListaProps";
import './App.css';

function App() {
  const allProps = useSelector(state => state.propiedades);
  //estados para lfiltros
  const [operacion, setOperacion] = useState('');
  const [tipoPropiedad, setTipoPropiedad] = useState('Todas');
  const [ambientes, setAmbientes] = useState(); //en el back lo convierto a int
  const [precioMin, setPrecioMin] = useState();
  const [precioMax, setPrecioMax] = useState();
  const [barrios, setBarrios] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProps(operacion, tipoPropiedad, precioMin, precioMax, ambientes, barrios));
  }, [dispatch, operacion, tipoPropiedad, ambientes, precioMin, precioMax, barrios]);

  
  return (
    <div className="App">
      <h1 className="tituloHome">Listado de Propiedades</h1>

        <FiltrosSelect
          precioMin={precioMin}
          precioMax={precioMax}
          setPrecioMin={setPrecioMin}
          setPrecioMax={setPrecioMax}
          setOperacion={setOperacion}
          setTipoPropiedad={setTipoPropiedad}
          setAmbientes={setAmbientes}
          setBarrios={setBarrios}
        />
      

      <ListaProps allProps={allProps} />

    </div>
  );
}

export default App;
