import { useEffect, useState } from 'react';
import { getJson } from '../API/resources';

// Loads one PokéAPI path. Pass null to skip.
const useResource = (path) => {
  const [state, setState] = useState({ path: null, data: null, error: null });

  useEffect(() => {
    if (!path) return undefined;
    let active = true;
    getJson(path)
      .then((data) => active && setState({ path, data, error: null }))
      .catch((err) => active && setState({ path, data: null, error: err.message }));
    return () => {
      active = false;
    };
  }, [path]);

  const current = state.path === path;
  return {
    data: current ? state.data : null,
    error: current ? state.error : null,
    loading: Boolean(path) && !current,
  };
};

export default useResource;
