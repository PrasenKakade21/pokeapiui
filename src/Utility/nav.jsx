// src/navigation/Nav.js
const Nav = {
  gotoHome: (navigate) => navigate('/'),

  gotoPokemon: (navigate, id) => navigate(`/pokemon/${id}`),

  gotoAbility: (navigate, id) => navigate(`/ability/${id}`),
  gotoType: (navigate, id) => navigate(`/type/${id}`),
  gotoMove: (navigate, id) => navigate(`/move/${id}`),
  gotoItem: (navigate, id) => navigate(`/item/${id}`),
  gotoCharacteristic: (navigate, id) => navigate(`/characteristic/${id}`),
  goBack: (navigate) => navigate(-1),
};

export default Nav;
