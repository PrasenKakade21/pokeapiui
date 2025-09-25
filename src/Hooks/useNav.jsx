// src/hooks/useNav.js
import { useNavigate } from 'react-router-dom';
import Nav from '../Utility/nav';

const useNav = () => {
  const navigate = useNavigate();

  return {
    gotoHome: () => Nav.gotoHome(navigate),
    gotoPokemon: (id) => Nav.gotoPokemon(navigate, id),
    gotoAbility: (id) => Nav.gotoAbility(navigate, id),
    gotoType: (id) => Nav.gotoType(navigate, id),
    gotoMove: (id) => Nav.gotoMove(navigate, id),
    gotoItem: (id) => Nav.gotoItem(navigate, id),
    gotoCharacteristic: (id) => Nav.gotoCharacteristic(navigate, id),
      goBack: (id) => Nav.goBack(navigate),
  };
};

export default useNav;
