import { GET_PROPS } from "../Actions/actionsType";

const initialState = {
    propiedades: [],
    totPropiedades: 0,
};


export default function rootReducer (state = initialState, action) {
    switch(action.type){
        case GET_PROPS:
            return {
                ...state,
                loading: false,
                propiedades: action.payload,
                totPropiedades: action.payload.length,
            };        
        default:
            return state;
    }
};